from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.core.security import require_admin
from app.db.database import get_db
from app.schemas import (
    PaginatedRequestsResponse,
    Priority,
    RequestCreate,
    RequestResponse,
    RequestUpdate,
    SortBy,
    SortOrder,
    Status,
)
from app.services.requests import (
    create_request,
    delete_request,
    ensure_request_exists,
    list_requests,
    update_request,
)

router = APIRouter(prefix="/requests", tags=["requests"])


@router.get("", response_model=PaginatedRequestsResponse)
def get_requests(
    status: Status | None = Query(default=None),
    priority: Priority | None = Query(default=None),
    q: str | None = Query(default=None, min_length=1, max_length=200),
    sort_by: SortBy = Query(default="created_at"),
    sort_order: SortOrder = Query(default="desc"),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=3, ge=1, le=100),
    db: Session = Depends(get_db),
):
    return list_requests(
        db=db,
        status_filter=status,
        priority_filter=priority,
        search=q,
        sort_by=sort_by,
        sort_order=sort_order,
        page=page,
        page_size=page_size,
    )


@router.get("/{request_id}", response_model=RequestResponse)
def get_request(request_id: int, db: Session = Depends(get_db)):
    return ensure_request_exists(db, request_id)


@router.post("", response_model=RequestResponse, status_code=201)
def post_request(data: RequestCreate, db: Session = Depends(get_db)):
    return create_request(db, data)


@router.patch("/{request_id}", response_model=RequestResponse)
def patch_request(
    request_id: int,
    data: RequestUpdate,
    db: Session = Depends(get_db),
):
    return update_request(db, request_id, data)


@router.delete("/{request_id}", status_code=204)
def remove_request(
    request_id: int,
    db: Session = Depends(get_db),
    _: str = Depends(require_admin),
):
    delete_request(db, request_id)

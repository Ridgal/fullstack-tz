from datetime import datetime, timezone
import math

from fastapi import HTTPException, status
from sqlalchemy import case, or_
from sqlalchemy.orm import Session

from app.models import Request as RequestModel
from app.models import utc_now
from app.schemas import (
    PaginatedRequestsResponse,
    Priority,
    RequestCreate,
    RequestUpdate,
    SortBy,
    SortOrder,
    Status,
)

PRIORITY_ORDER = case(
    (RequestModel.priority == "high", 1),
    (RequestModel.priority == "normal", 2),
    (RequestModel.priority == "low", 3),
    else_=4,
)


def ensure_request_exists(db: Session, request_id: int) -> RequestModel:
    request = db.get(RequestModel, request_id)
    if request is None:
        raise HTTPException(status_code=404, detail="Request not found")
    return request


def ensure_request_editable(request: RequestModel) -> None:
    if request.status == "done":
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Requests in 'done' status cannot be modified",
        )


def ensure_request_deletable(request: RequestModel) -> None:
    if request.status == "done":
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Requests in 'done' status cannot be deleted",
        )


def apply_sorting(query, sort_by: SortBy, sort_order: SortOrder):
    column = RequestModel.created_at if sort_by == "created_at" else PRIORITY_ORDER

    if sort_order == "desc":
        return query.order_by(column.desc())
    return query.order_by(column.asc())


def list_requests(
    db: Session,
    status_filter: Status | None = None,
    priority_filter: Priority | None = None,
    search: str | None = None,
    sort_by: SortBy = "created_at",
    sort_order: SortOrder = "desc",
    page: int = 1,
    page_size: int = 3,
) -> PaginatedRequestsResponse:
    query = db.query(RequestModel)

    if status_filter is not None:
        query = query.filter(RequestModel.status == status_filter)
    if priority_filter is not None:
        query = query.filter(RequestModel.priority == priority_filter)
    if search is not None:
        pattern = f"%{search}%"
        query = query.filter(
            or_(
                RequestModel.title.ilike(pattern),
                RequestModel.description.ilike(pattern),
            )
        )

    total = query.count()
    pages = math.ceil(total / page_size) if total else 0
    offset = (page - 1) * page_size
    items = (
        apply_sorting(query, sort_by, sort_order)
        .offset(offset)
        .limit(page_size)
        .all()
    )

    return PaginatedRequestsResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        pages=pages,
    )


def create_request(db: Session, data: RequestCreate) -> RequestModel:
    now = utc_now()
    request = RequestModel(
        title=data.title,
        description=data.description,
        status="new",
        priority=data.priority,
        created_at=now,
        updated_at=now,
    )
    db.add(request)
    db.commit()
    db.refresh(request)
    return request


def update_request(
    db: Session,
    request_id: int,
    data: RequestUpdate,
) -> RequestModel:
    request = ensure_request_exists(db, request_id)
    update_data = data.model_dump(exclude_unset=True)
    if not update_data:
        return request

    ensure_request_editable(request)

    for field, value in update_data.items():
        setattr(request, field, value)
    request.updated_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(request)
    return request


def delete_request(db: Session, request_id: int) -> None:
    request = ensure_request_exists(db, request_id)
    ensure_request_deletable(request)

    db.delete(request)
    db.commit()

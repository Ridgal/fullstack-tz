from datetime import datetime, timezone
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_serializer

Status = Literal["new", "in_progress", "done"]
Priority = Literal["low", "normal", "high"]
SortBy = Literal["created_at", "priority"]
SortOrder = Literal["asc", "desc"]


class RequestCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=120)
    description: str | None = Field(default=None, max_length=1000)
    priority: Priority = "normal"


class RequestUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=3, max_length=120)
    description: str | None = Field(default=None, max_length=1000)
    status: Status | None = None
    priority: Priority | None = None


def ensure_utc(value: datetime) -> datetime:
    if value.tzinfo is None:
        return value.replace(tzinfo=timezone.utc)
    return value.astimezone(timezone.utc)


class RequestResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    description: str | None
    status: Status
    priority: Priority
    created_at: datetime
    updated_at: datetime

    @field_serializer("created_at", "updated_at")
    def serialize_utc_datetime(self, value: datetime) -> datetime:
        return ensure_utc(value)


class PaginatedRequestsResponse(BaseModel):
    items: list[RequestResponse]
    total: int
    page: int
    page_size: int
    pages: int

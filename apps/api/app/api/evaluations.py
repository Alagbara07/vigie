from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.auth.deps import Principal, require_member
from app.core.database import get_db
from app.domain.errors import NotFoundError
from app.schemas.evaluation import EvaluationRead, EvaluationRunRequest
from app.services.evaluation import run_evaluation

router = APIRouter(prefix="/api")


@router.post("/evaluations/run", response_model=EvaluationRead)
def post_run_evaluation(
    payload: EvaluationRunRequest,
    principal: Principal = Depends(require_member),
    session: Session = Depends(get_db),
) -> EvaluationRead:
    del principal
    try:
        moment = payload.reference_time or datetime.now(timezone.utc)
        return run_evaluation(session, payload.business_id, moment)
    except NotFoundError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc

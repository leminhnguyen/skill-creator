import logging

from fastapi import APIRouter
from fastapi.responses import StreamingResponse

from models import ChatRequest
from services import openai_service

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/chat")
async def chat(request: ChatRequest):
    logger.info("[POST /chat] mode=%s mentioned_skill=%s messages=%d",
                request.mode, request.mentioned_skill, len(request.messages))
    async def generate():
        async for event_data in openai_service.stream_chat(
            messages=[m.model_dump() for m in request.messages],
            mode=request.mode,
            mentioned_skill=request.mentioned_skill,
        ):
            yield f"data: {event_data}\n\n"

    return StreamingResponse(
        generate(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
            "Connection": "keep-alive",
        },
    )

from pydantic import BaseModel
from typing import Optional, List


class ChatMessage(BaseModel):
    role: str  # "user" | "assistant"
    content: str


class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    mode: str  # "create" | "edit" | "use"
    mentioned_skill: Optional[str] = None


class SkillMeta(BaseModel):
    name: str
    description: str
    display_name: Optional[str] = None
    short_description: Optional[str] = None
    default_prompt: Optional[str] = None
    brand_color: Optional[str] = None


class FileNode(BaseModel):
    name: str
    path: str
    type: str  # "file" | "directory"
    content: Optional[str] = None
    children: Optional[List["FileNode"]] = None


FileNode.model_rebuild()


class SkillDetail(BaseModel):
    meta: SkillMeta
    tree: FileNode

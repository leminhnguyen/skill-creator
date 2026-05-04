import re
import shutil
from pathlib import Path
from typing import Optional

import yaml

SKILLS_DIR = Path(__file__).parent.parent.parent / "skills"


def get_skills_dir() -> Path:
    SKILLS_DIR.mkdir(parents=True, exist_ok=True)
    return SKILLS_DIR


def _parse_frontmatter(content: str) -> dict:
    match = re.match(r"^---\n(.*?)\n---", content, re.DOTALL)
    if not match:
        return {}
    try:
        return yaml.safe_load(match.group(1)) or {}
    except Exception:
        return {}


def _parse_openai_yaml(yaml_path: Path) -> dict:
    if not yaml_path.exists():
        return {}
    try:
        with open(yaml_path) as f:
            data = yaml.safe_load(f) or {}
        # Support both formats: with "interface:" wrapper and flat
        return data.get("interface", data)
    except Exception:
        return {}


def list_skills() -> list:
    skills_dir = get_skills_dir()
    skills = []
    for item in sorted(skills_dir.iterdir()):
        if not item.is_dir() or item.name.startswith("."):
            continue
        skill_md = item / "SKILL.md"
        if not skill_md.exists():
            continue
        content = skill_md.read_text(encoding="utf-8")
        fm = _parse_frontmatter(content)
        ui = _parse_openai_yaml(item / "agents" / "openai.yaml")
        skills.append(
            {
                "name": fm.get("name", item.name),
                "description": fm.get("description", ""),
                "display_name": ui.get("display_name"),
                "short_description": ui.get("short_description"),
                "default_prompt": ui.get("default_prompt"),
                "brand_color": ui.get("brand_color"),
            }
        )
    return skills


def get_skill(name: str) -> Optional[dict]:
    skills_dir = get_skills_dir()
    skill_dir = skills_dir / name
    if not skill_dir.exists():
        return None

    def build_tree(path: Path, rel: str = "") -> dict:
        if path.is_file():
            try:
                content = path.read_text(encoding="utf-8")
            except Exception:
                content = "[binary file]"
            return {"name": path.name, "path": rel or path.name, "type": "file", "content": content}
        children = []
        for child in sorted(path.iterdir(), key=lambda p: (p.is_dir(), p.name)):
            child_rel = f"{rel}/{child.name}" if rel else child.name
            children.append(build_tree(child, child_rel))
        return {"name": path.name, "path": rel or path.name, "type": "directory", "children": children}

    skill_md = skill_dir / "SKILL.md"
    content = skill_md.read_text(encoding="utf-8") if skill_md.exists() else ""
    fm = _parse_frontmatter(content)
    ui = _parse_openai_yaml(skill_dir / "agents" / "openai.yaml")
    return {
        "meta": {
            "name": fm.get("name", name),
            "description": fm.get("description", ""),
            "display_name": ui.get("display_name"),
            "short_description": ui.get("short_description"),
            "default_prompt": ui.get("default_prompt"),
            "brand_color": ui.get("brand_color"),
        },
        "tree": build_tree(skill_dir),
    }


def get_skill_frontmatter(name: str) -> dict:
    skills_dir = get_skills_dir()
    skill_md = skills_dir / name / "SKILL.md"
    if not skill_md.exists():
        return {}
    content = skill_md.read_text(encoding="utf-8")
    return _parse_frontmatter(content)


def write_skill_files(skill_name: str, files: dict) -> None:
    skills_dir = get_skills_dir()
    skill_dir = skills_dir / skill_name
    for rel_path, content in files.items():
        full_path = (skill_dir / rel_path).resolve()
        if skill_dir.resolve() not in full_path.parents and full_path != skill_dir.resolve():
            raise ValueError(f"Invalid skill file path: {rel_path}")
        full_path.parent.mkdir(parents=True, exist_ok=True)
        full_path.write_text(content, encoding="utf-8")


def delete_skill(skill_name: str) -> bool:
    skills_dir = get_skills_dir()
    skill_dir = skills_dir / skill_name
    if skill_dir.exists():
        shutil.rmtree(skill_dir)
        return True
    return False


def get_skill_context(skill_name: str) -> str:
    skills_dir = get_skills_dir()
    skill_dir = skills_dir / skill_name
    if not skill_dir.exists():
        return ""
    parts = []
    for path in sorted(skill_dir.rglob("*")):
        if path.is_file():
            rel = path.relative_to(skill_dir)
            try:
                content = path.read_text(encoding="utf-8")
                parts.append(f"### {rel}\n\n```\n{content}\n```\n")
            except Exception:
                pass
    return "\n".join(parts)

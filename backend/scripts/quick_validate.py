#!/usr/bin/env python3
"""Quick validation script for skills."""
import re
import sys
from pathlib import Path

import yaml

MAX_SKILL_NAME_LENGTH = 64

DATA_OUTPUT_KEYWORDS = {
    "chart",
    "line chart",
    "bar chart",
    "plot",
    "graph",
    "table",
    "report",
    "pdf",
    "csv",
    "excel",
    "xlsx",
    "price",
    "numeric",
    "biểu đồ",
    "bieu do",
    "đồ thị",
    "do thi",
    "bảng",
    "bang",
    "báo cáo",
    "bao cao",
    "giá",
    "gia",
    "số liệu",
    "so lieu",
}

NETWORK_SCRIPT_PATTERNS = {
    "import requests",
    "from requests",
    "import httpx",
    "from httpx",
    "import aiohttp",
    "from aiohttp",
    "urllib.request",
    "from urllib",
    "import urllib",
    "beautifulsoup",
    "from bs4",
    "import bs4",
    "selenium",
    "playwright",
    "requests.get(",
    "requests.post(",
    "httpx.get(",
    "httpx.post(",
    "urlopen(",
}


def _tool_type(tool):
    if isinstance(tool, str):
        return tool.strip()
    if isinstance(tool, dict):
        return str(tool.get("type", "")).strip()
    return ""


def _is_data_output_skill(skill_path, frontmatter, content):
    searchable = " ".join(
        [
            str(frontmatter.get("name", "")),
            str(frontmatter.get("description", "")),
            content,
        ]
    ).lower()
    return any(keyword in searchable for keyword in DATA_OUTPUT_KEYWORDS)


def _script_texts(skill_path):
    scripts_dir = skill_path / "scripts"
    if not scripts_dir.exists():
        return []
    texts = []
    for path in scripts_dir.rglob("*.py"):
        try:
            texts.append((path, path.read_text(encoding="utf-8").lower()))
        except Exception:
            continue
    return texts


def validate_skill(skill_path):
    skill_path = Path(skill_path)
    skill_md = skill_path / "SKILL.md"

    if not skill_md.exists():
        return False, "SKILL.md not found"

    content = skill_md.read_text(encoding="utf-8")
    if not content.startswith("---"):
        return False, "No YAML frontmatter found"

    match = re.match(r"^---\n(.*?)\n---", content, re.DOTALL)
    if not match:
        return False, "Invalid frontmatter format"

    frontmatter_text = match.group(1)
    try:
        frontmatter = yaml.safe_load(frontmatter_text)
        if not isinstance(frontmatter, dict):
            return False, "Frontmatter must be a YAML dictionary"
    except yaml.YAMLError as e:
        return False, f"Invalid YAML in frontmatter: {e}"

    allowed_properties = {"name", "description", "license", "allowed-tools", "metadata", "compatibility"}
    unexpected_keys = set(frontmatter.keys()) - allowed_properties
    if unexpected_keys:
        allowed = ", ".join(sorted(allowed_properties))
        unexpected = ", ".join(sorted(unexpected_keys))
        return False, f"Unexpected key(s) in SKILL.md frontmatter: {unexpected}. Allowed: {allowed}"

    if "name" not in frontmatter:
        return False, "Missing 'name' in frontmatter"
    if "description" not in frontmatter:
        return False, "Missing 'description' in frontmatter"

    name = str(frontmatter.get("name", "")).strip()
    if name:
        if not re.match(r"^[a-z0-9-]+$", name):
            return False, f"Name '{name}' should be hyphen-case (lowercase letters, digits, and hyphens only)"
        if name.startswith("-") or name.endswith("-") or "--" in name:
            return False, f"Name '{name}' cannot start/end with hyphen or contain consecutive hyphens"
        if len(name) > MAX_SKILL_NAME_LENGTH:
            return False, f"Name is too long ({len(name)} chars). Maximum is {MAX_SKILL_NAME_LENGTH}."

    description = str(frontmatter.get("description", "")).strip()
    if description:
        if "<" in description or ">" in description:
            return False, "Description cannot contain angle brackets (< or >)"
        if len(description) > 1024:
            return False, f"Description is too long ({len(description)} chars). Maximum is 1024."

    allowed_tools = frontmatter.get("allowed-tools") or []
    if isinstance(allowed_tools, (str, dict)):
        allowed_tools = [allowed_tools]
    if not isinstance(allowed_tools, list):
        return False, "'allowed-tools' must be a list when provided"

    tool_types = {_tool_type(tool) for tool in allowed_tools}
    if "code_interpreter" in tool_types:
        return False, "code_interpreter is not allowed in skill frontmatter"

    if _is_data_output_skill(skill_path, frontmatter, content):
        if "image_generation" in tool_types:
            return False, "Data charts/reports must not use image_generation; generate deterministic output with scripts instead"
        scripts_dir = skill_path / "scripts"
        has_script = scripts_dir.exists() and any(path.suffix == ".py" for path in scripts_dir.rglob("*.py"))
        if not has_script:
            return False, "Data charts/reports/calculations must include at least one scripts/*.py implementation"
        if "web_search" in tool_types:
            for path, text in _script_texts(skill_path):
                if any(pattern in text for pattern in NETWORK_SCRIPT_PATTERNS):
                    return False, (
                        f"{path.relative_to(skill_path)} appears to fetch/crawl the web. "
                        "Skills using web_search must gather data with hosted web_search and use scripts only for validation, transformation, or rendering."
                    )

    return True, "Skill is valid!"


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python quick_validate.py <skill_directory>")
        sys.exit(1)
    valid, message = validate_skill(sys.argv[1])
    print(message)
    sys.exit(0 if valid else 1)

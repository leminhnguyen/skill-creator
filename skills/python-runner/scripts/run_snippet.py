#!/usr/bin/env python3
"""
Run a Python code snippet safely using subprocess.
Usage: python run_snippet.py "<code>" [timeout_seconds]
"""
import sys
import tempfile
import subprocess
import os

def run_snippet(code: str, timeout: int = 10) -> dict:
    with tempfile.NamedTemporaryFile(
        mode='w', suffix='.py', delete=False, encoding='utf-8'
    ) as f:
        f.write(code)
        tmp_path = f.name

    try:
        result = subprocess.run(
            [sys.executable, tmp_path],
            capture_output=True,
            text=True,
            timeout=timeout,
        )
        return {
            "stdout": result.stdout,
            "stderr": result.stderr,
            "exit_code": result.returncode,
        }
    except subprocess.TimeoutExpired:
        return {"stdout": "", "stderr": "Execution timed out", "exit_code": -1}
    finally:
        os.unlink(tmp_path)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: run_snippet.py <code> [timeout]")
        sys.exit(1)

    code = sys.argv[1]
    timeout = int(sys.argv[2]) if len(sys.argv) > 2 else 10
    out = run_snippet(code, timeout)

    if out["stdout"]:
        print("stdout:", out["stdout"], end="")
    if out["stderr"]:
        print("stderr:", out["stderr"], end="", file=sys.stderr)
    sys.exit(out["exit_code"])

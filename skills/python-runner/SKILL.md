---
name: python-runner
description: |
  Use this skill when the user asks to run, execute, or test Python code snippets.
  Writes the code to a temporary file and executes it safely using subprocess.
  Returns stdout, stderr, and exit code.
---

# Python Runner Skill

This skill executes Python code snippets safely in an isolated subprocess.

## When to use
- User wants to run or test Python code
- User asks "what does this code output?"
- User wants to verify logic in a small Python snippet

## Procedure

1. Accept the Python code from the user
2. Write the code to a temporary `.py` file using `tempfile`
3. Execute the file with `python3` using `subprocess.run`
4. Capture and return stdout, stderr, and exit code
5. Clean up the temporary file

## Example

User: "Run this: `print(sum(range(10)))`"
→ Execute and return: "Output: 45"

#!/bin/bash
# PreToolUse hook: blocks Write/Edit calls that target protected files.
# Exit codes: 0 = allowed, 2 = blocked (stderr is fed back to Claude)

# Python instead of jq (not installed by default on Windows); normalizes \ to /
FILE_PATH=$(bash "$(dirname "$0")/run-python.sh" -c '
import json, sys
path = json.load(sys.stdin.buffer).get("tool_input", {}).get("file_path") or ""
sys.stdout.buffer.write(path.replace("\\", "/").encode("utf-8"))
')

PROTECTED_PATTERNS=(".env" "package-lock.json" ".git/")

for pattern in "${PROTECTED_PATTERNS[@]}"; do
  if [[ "$FILE_PATH" == *"$pattern"* ]]; then
    echo "Blocked: '$FILE_PATH' matches protected pattern '$pattern'" >&2
    exit 2
  fi
done
exit 0

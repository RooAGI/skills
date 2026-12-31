#!/bin/bash
# The reward is the share of questions answered with a passage from the right chapter.
WORKSPACE="${MEMBRICK_WORKSPACE:-/workspace}"
REWARD_DIR="${HARBOR_REWARD_DIR:-/logs/verifier}"
mkdir -p "$REWARD_DIR"
python3 - "$WORKSPACE/answers.json" "$(dirname "$0")/expected.json" > "$REWARD_DIR/reward.txt" <<'PY'
import json
import sys

try:
    with open(sys.argv[1], encoding="utf-8") as file:
        answers = json.load(file)
except (OSError, ValueError):
    answers = {}
if not isinstance(answers, dict):
    answers = {}
with open(sys.argv[2], encoding="utf-8") as file:
    expected = json.load(file)
right = sum(str(answers.get(number, "")).strip() in accepted for number, accepted in expected.items())
print(round(right / len(expected), 4))
PY

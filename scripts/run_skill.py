#!/usr/bin/env python3
"""Python CLI runner for ai-report-generator."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "slug": "ai-report-generator",
  "title": "AI Report Generator - Compile raw metrics and updates into executive weekly, monthly, and project reports | Tổng hợp số liệu thành báo cáo tuần, tháng và báo cáo tiến độ dự án",
  "description": "Compile raw metrics and updates into executive weekly, monthly, and project reports. Tổng hợp số liệu thành báo cáo tuần, tháng và báo cáo tiến độ dự án. Target: Managers, Analysts, Teams / Quản lý, Chuyên viên phân tích.",
  "prompts": [
    "Weekly & monthly executive updates (Báo cáo điều hành tuần / tháng):",
    "Synthesize operational KPIs, wins, misses, and top priorities for leadership",
    "Project & sprint status reports (Báo cáo tiến độ dự án / sprint):"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
}""")


def build_template() -> Dict[str, str]:
    return {field: "" for field in SKILL_SPEC["requiredFields"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    missing: List[str] = []
    present: List[str] = []
    for field in SKILL_SPEC["requiredFields"]:
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    return {"slug": SKILL_SPEC["slug"], "ready": len(missing) == 0, "present": present, "missing": missing}


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    args = parser.parse_args()
    if args.template:
        Path(args.template).write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        return 0
    if args.validate:
        report = validate_payload(json.loads(Path(args.validate).read_text(encoding="utf-8")))
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    print(json.dumps({"slug": SKILL_SPEC["slug"], "title": SKILL_SPEC["title"], "fields": SKILL_SPEC["requiredFields"]}, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())

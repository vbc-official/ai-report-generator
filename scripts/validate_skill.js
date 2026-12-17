#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };

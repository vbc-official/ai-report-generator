import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}

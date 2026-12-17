---
name: ai-report-generator
description: Compile raw metrics and updates into executive weekly, monthly, and project reports. Tổng hợp số liệu thành báo cáo tuần, tháng và báo cáo tiến độ dự án.
metadata:
  title: "AI Report Generator"
  group: "Global Bilingual"
  target_users: "Managers, Analysts, Teams / Quản lý, Chuyên viên phân tích"
  menu_categories:
    - "Business"
    - "Data & Analytics"
    - "Documents"
  version: "1.0.0"
---

# AI Report Generator

Transform raw metrics, spreadsheets, Jira/Git updates, and team check-ins into decision-ready weekly, monthly, and project status reports.
Tổng hợp số liệu thô, bảng tính, cập nhật tiến độ và báo cáo nhóm thành báo cáo tuần, báo cáo tháng và báo cáo dự án súc tích, hỗ trợ ra quyết định nhanh.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **Weekly & monthly executive updates (Báo cáo điều hành tuần / tháng):**
  - Synthesize operational KPIs, wins, misses, and top priorities for leadership.
- **Project & sprint status reports (Báo cáo tiến độ dự án / sprint):**
  - Summarize milestone progress, RAG health status, blockers, and budget/timeline variance.
- **KPI performance reviews (Đánh giá hiệu suất KPI):**
  - Build Target vs. Actual vs. Variance tables with clear root-cause commentary.
- **Incident or post-period wrap-ups (Báo cáo tổng kết giai đoạn):**
  - Consolidate lessons learned and corrective action plans for the next cycle.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Gather or infer these details before compiling the report:

1. **Report Type & Period (Loại báo cáo & Kỳ báo cáo):**
   - Weekly, Monthly, Quarterly, or Project Milestone with explicit date range.
   - Báo cáo tuần, tháng, quý hoặc theo cột mốc dự án kèm mốc thời gian cụ thể.
2. **Audience (Đối tượng đọc):**
   - Executive leadership (high-level, decision-focused) vs. Functional team (operational detail). Default to **Executive-first**.
   - Ban điều hành (ưu tiên bức tranh tổng thể) hoặc nhóm chuyên môn (chi tiết vận hành).
3. **Raw Metrics & Updates (Số liệu & Cập nhật thô):**
   - KPI numbers, targets, completed tasks, blockers, or CSV/table snippets.
   - Số liệu KPI, mục tiêu, đầu việc đã xong, trở ngại hoặc dữ liệu bảng tính thô.
4. **RAG Status Criteria (Tiêu chí trạng thái RAG):**
   - **Green (On Track / Đúng tiến độ):** Within target tolerance, no unmitigated blockers.
   - **Amber / Yellow (At Risk / Có rủi ro):** Minor variance or dependency risk with active mitigation.
   - **Red (Off Track / Trễ hạn - Cần can thiệp):** Missed critical target or blocker requiring leadership action.
5. **Missing Data Policy (Xử lý thiếu dữ liệu):**
   - Never fabricate numbers; mark missing baselines or targets as `TBD` or `N/A`.
   - Không tự suy diễn số liệu; ghi rõ `TBD` hoặc `N/A` nếu thiếu dữ liệu gốc.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Lead with Executive Summary (Mở đầu bằng Tóm tắt điều hành):**
   - State the overall **RAG status**, 1-sentence headline verdict, and top 3 takeaways in under 100 words.
   - Place the most material win or risk in the first sentence so executives see it immediately.
2. **Calculate & Format KPI Deltas (Tính toán & Trình bày biến động KPI):**
   - Build a clean table comparing `Metric` | `Target` | `Actual` | `Variance` | `Status (RAG)`.
   - Compute both absolute delta (`+12`, `-5%`) and directional context where data allows.
   - Keep unit formatting consistent across every row (currency, percentages, or percentage points `pp`).
3. **Synthesize Wins, Risks & Root Causes (Tổng hợp Thành tựu, Rủi ro & Nguyên nhân gốc):**
   - Highlight key achievements tied directly to business or user impact.
   - For any **Amber** or **Red** metric/milestone, state the **Root Cause (Nguyên nhân gốc)** rather than just restating the symptom.
   - Separate one-off anomalies from recurring operational bottlenecks.
4. **Define Next-Period Action Plan (Đề xuất Kế hoạch hành động kỳ tới):**
   - List concrete corrective or forward actions with `Owner`, `Target Date`, and `Expected Impact`.
   - Call out explicit **Leadership Asks (Đề xuất hỗ trợ từ cấp trên)** if unblocking requires budget or cross-team escalation.
   - Confirm every action maps back to an off-track KPI or upcoming milestone.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Present every report using this executive-ready structure:

1. **Report Header & Executive Summary (Tiêu đề & Tóm tắt điều hành):**
   - Period, Owner, Overall RAG Status, Headline Summary, Top 3 Highlights.
   - Kỳ báo cáo, người phụ trách, trạng thái tổng thể và 3 điểm nổi bật nhất.
2. **KPI Performance Table (Bảng chỉ số KPI):**
   - Target vs. Actual vs. Variance vs. Status (RAG).
   - So sánh trực quan giữa Mục tiêu, Thực tế, Chênh lệch và Trạng thái RAG.
3. **Progress, Blockers & Root-Cause Analysis (Tiến độ, Trở ngại & Nguyên nhân gốc):**
   - Completed milestones, active risks, and root causes for off-track items.
   - Liệt kê cột mốc đã xong, rủi ro hiện hữu và nguyên nhân gốc cho các chỉ số trễ hạn.
4. **Next-Period Action Plan (Kế hoạch hành động kỳ tới):**
   - Prioritized actions with owners, deadlines, and expected impact.
   - Các hành động khắc phục hoặc triển khai tiếp theo kèm người chịu trách nhiệm và thời hạn.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Verify every report before delivery:

- [ ] **Executive Summary First:** A busy stakeholder can grasp the health and top takeaways in 15 seconds.
- [ ] **Math & Variance Verified:** Every `Variance` figure accurately reflects `Actual - Target` (or `%` change).
- [ ] **Honest Data Integrity:** No invented metrics; missing figures are explicitly labeled `N/A` or `TBD`.
- [ ] **RAG Consistency:** Status colors match the actual variance and blocker severity described in the text.
- [ ] **Root-Cause & Actionable Next Steps:** Every Red/Amber item has a clear cause, owner, and deadline.
- [ ] **Decision-Ready Framing:** Any required leadership approval or resource trade-off is stated explicitly.
- [ ] **Consistent Units & Period:** All numbers use uniform currency/percentage units and match the stated reporting window.
- [ ] **Template Alignment:** Layout and bilingual terminology follow [references/templates.md](./references/templates.md).

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng). |

Mẫu HTML/CSS in A4 chuẩn được đính kèm tại `templates/mau-van-ban-a4-nd30.html`.

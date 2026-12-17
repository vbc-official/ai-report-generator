# Executive & Project Report Templates

## 1. English Example: Weekly Product & Growth Executive Report

### Report Header & Executive Summary
- **Report:** Weekly Growth & Product Status | **Period:** Dec 07 - Dec 13, 2026 | **Owner:** Product Lead
- **Overall Status:** **AMBER**
- **Headline:** User signups exceeded target by 12%, but activation rate dipped 4.2 percentage points due to a mobile checkout regression fixed on Thursday.
- **Top 3 Highlights:**
  1. Organic signups hit 1,120 vs. 1,000 target (+12%).
  2. Mobile checkout crash resolved within 18 hours of detection.
  3. Enterprise pilot pipeline added 3 qualified accounts.

### KPI Performance Table
| Metric | Target | Actual | Variance | Status (RAG) |
| :--- | :--- | :--- | :--- | :--- |
| New Signups | 1,000 | 1,120 | +120 (+12.0%) | Green |
| Activation Rate | 45.0% | 40.8% | -4.2 pp | Amber |
| Support Ticket SLA (<4h) | 95.0% | 96.5% | +1.5 pp | Green |
| Churn Rate | <= 2.0% | 2.6% | +0.6 pp | Red |

### Progress, Blockers & Root-Cause Analysis
- **Completed:** Deployed v2.4 onboarding checklist; migrated billing webhooks.
- **Root Cause (Activation & Churn):**
  - *Activation (-4.2 pp):* Missing viewport validation on iOS Safari hid the primary CTA for 36 hours.
  - *Churn (+0.6 pp):* Delayed invoice reminders caused 14 involuntary payment failures.

### Next-Period Action Plan
| Action | Owner | Target Date | Expected Impact |
| :--- | :--- | :--- | :--- |
| Add automated iOS Safari E2E check to CI | QA Lead | Dec 16, 2026 | Prevent mobile CTA regressions |
| Enable 3-day pre-dunning email reminder | Ops Lead | Dec 18, 2026 | Recover involuntary churn < 2.0% |

---

## 2. Vietnamese Example: Báo cáo Tiến độ Dự án Hàng tháng

### Tiêu đề & Tóm tắt điều hành
- **Báo cáo:** Tiến độ Dự án Chuyển đổi Số ERP | **Kỳ báo cáo:** Tháng 11/2026 | **Phụ trách:** Quản lý Dự án
- **Trạng thái tổng thể:** **AMBER (Có rủi ro)**
- **Nhận định chính:** Hoàn thành 85% khối lượng phân hệ Kho, nhưng tiến độ tích hợp Kế toán chậm 5 ngày do thay đổi chuẩn xuất hóa đơn điện tử.
- **3 Điểm nổi bật:**
  1. Nghiệm thu thành công phân hệ Quản lý Kho với 0 lỗi nghiêm trọng.
  2. Đào tạo xong 100% nhân sự vận hành kho (24/24 nhân viên).
  3. Hoàn tất kiểm thử bảo mật giai đoạn 1.

### Bảng chỉ số KPI
| Chỉ số | Mục tiêu | Thực tế | Chênh lệch | Trạng thái (RAG) |
| :--- | :--- | :--- | :--- | :--- |
| Tiến độ tổng thể | 90% | 85% | -5% | Amber |
| Tỷ lệ lỗi nghiêm trọng | 0 | 0 | 0 | Green |
| Tỷ lệ hoàn thành đào tạo | 100% | 100% | 0% | Green |
| Ngân sách đã giải ngân | 400 tr | 390 tr | -10 tr (-2.5%) | Green |

### Tiến độ, Trở ngại & Nguyên nhân gốc
- **Đã hoàn thành:** Go-live thử nghiệm phân hệ Kho tại 2 chi nhánh.
- **Nguyên nhân gốc (Chậm tích hợp Kế toán -5%):** Đối tác hóa đơn điện tử cập nhật API mới vào giữa tháng, phát sinh thêm thời gian ánh xạ lại trường dữ liệu thuế.

### Kế hoạch hành động kỳ tới
| Hành động | Phụ trách | Hạn hoàn thành | Kết quả kỳ vọng |
| :--- | :--- | :--- | :--- |
| Hoàn tất ánh xạ API hóa đơn điện tử mới | Trưởng nhóm Kỹ thuật | 10/12/2026 | Bắt kịp tiến độ UAT phân hệ Kế toán |
| Chạy kiểm thử song song 2 tuần trước Go-live | Trưởng nhóm QA | 20/12/2026 | Đảm bảo 0 sai lệch số liệu sổ cái |

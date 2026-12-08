# Ngày tốt / xấu — quy ước dùng trên Lịch Việt

Tính toán qua [`@lichta/core`](https://lichta.zeforc.com/api) (tham chiếu API chính thức). Đây là **lịch truyền thống / almanac**, không phải lời thầy.

## Nguồn hàm

| Tín hiệu | API | Ghi chú |
| --- | --- | --- |
| Hoàng Đạo / Hắc Đạo | `isAuspiciousDay(jd)`, `getDayThanSat(jd)` | Tháng Kiến theo tiết khí (mặc định) |
| Trực | `getTruc` / `getTrucQuality` | Chỉ **Phá, Nguy = Xấu**; **Thành, Khai = Tốt**; còn lại Trung bình (theo docs lichta) |
| Ngày kỵ dân gian | `getDayTaboos(lunar)` | Tam Nương, Nguyệt Kỵ, Dương Công, Sát Chủ, Thọ Tử, Vãng Vong |
| Giờ hoàng đạo | `getAuspiciousHours(jd)` | Đã có trên chi tiết ngày |

## Cách chấm (mã: `js/ze-ri.js`)

1. Hoàng Đạo: cộng điểm · Hắc Đạo: trừ điểm  
2. Trực tốt / xấu: ±2 · Trung bình: không đổi điểm nhưng vẫn ghi lý do  
3. Có `hasTaboo`: trừ mạnh hơn với **Cưới hỏi / Nhập trạch / Động thổ**  
4. Nhãn: `score >= 2` → **Tốt**; `score <= -2` → **Xấu**; còn lại **Trung**  
5. Cưới hỏi / Động thổ có kỵ nhật: không bao giờ gắn nhãn **Tốt**

## Việc người dùng chọn

Chung · Cưới hỏi · Khai trương · Nhập trạch · Xuất hành · Động thổ  

Cùng bộ tín hiệu; trọng số khác nhau theo việc (xem `scoreDay`).

## Không làm trong bản này

- Hợp tuổi / xung tuổi người dùng  
- Giờ đẹp theo từng việc (chỉ liệt kê giờ hoàng đạo chung)  
- Luận giải AI  

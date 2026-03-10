# Bài 5: Hoạt động phòng không nhân dân - Trang web Giáo dục Quốc phòng (Nâng cao)

## 📋 Tổng quan

Đây là một trang web interative (tương tác) về **Hoạt động phòng không nhân dân trong thời chiến**, được thiết kế cho mục đích giáo dục Quốc phòng và An ninh. Trang web này cung cấp thông tin chi tiết thông qua giao diện trực quan và tương tác cao.

---

## 🎯 Các Tính Năng Chính

### 1. **Chế độ thời chiến (War Mode) 🚨**

**Mô tả:** Bấm nút "Siren" (🚨) ở góc phải thanh công cụ để kích hoạt chế độ thời chiến.

**Hiệu ứng:**
- ✅ Phát âm thanh còi báo động (~3-4 giây)
- ✅ Phủ lớp overlay màu đỏ nhấp nháy trên toàn màn hình
- ✅ Hiện thông báo cảnh báo: **"CẢNH BÁO: PHÁT HIỆN TẬP KÍCH ĐƯỜNG KHÔNG"**
- ✅ Thay đổi giao diện từ màu xanh (peace mode) sang màu đỏ/cam (war mode)
- ✅ Radar quay nhanh gấp đôi (animation: 4s → 2s)
- ✅ Xuất hiện các mục tiêu bổ sung trên bản đồ radar
- ✅ Nội dung tự động chuyển đổi giữa chế độ bình thường và thời chiến

**Cách sử dụng khi thuyết trình:**
1. Nói: "Khi có tiếng còi báo động cất lên, hệ thống sẽ chuyển sang trạng thái thời chiến..."
2. Bấm nút 🚨 → Hiệu ứng kích hoạt
3. Bấm lại để tắt (Peace mode)

---

### 2. **Điều hướng bàn phím (Keyboard Navigation) ⌨️**

Bạn có thể điều hướng bằng bàn phím mà không cần chuột:

| Phím                | Chức năng                           |
|---------------------|-------------------------------------|
| **← Arrow Left**    | Quay lại Tab trước đó                |
| **→ Arrow Right**   | Chuyển sang Tab tiếp theo            |
| **Space Bar**       | Đóng Modal (nếu Modal đang mở)      |
| **Escape**          | Đóng Modal/Presenter Mode           |
| **Ctrl + W**        | Bật/Tắt chế độ War Mode             |

---

### 3. **Chế độ thuyết trình (Presenter Mode) 📺**

**Mô tả:** Bấm nút "Expand" (📐) để phóng to hình ảnh minh họa lên toàn màn hình.

**Chức năng:**
- ✅ Phóng to bất kỳ hình ảnh nào lên 95% chiều rộng/cao màn hình
- ✅ Làm mờ background (black overlay 95%)
- ✅ Bấm **Escape** hoặc nút ✕ để thoát
- ✅ Lý tưởng cho khi bạn cần giải thích chi tiết một minh họa

**Sử dụng:**
1. Bấm nút 📐 khi muốn phóng to hình ảnh
2. Thuyết trình về hình ảnh
3. Bấm Escape để quay lại

---

### 4. **Cải tiến UI/UX 🎨**

#### Typography (Cỡ chữ & Độ sáng)
- ✅ Font size cho `<p>` tăng từ 0.95rem → 1.05rem (dễ đọc hơn cho học sinh ngồi cuối lớp)
- ✅ Tất cả text được hiển thị với độ sáng cao (#ffffff, #cbd5e0, #e2e8f0)
- ✅ Contrast tội thiểu 4.5:1 (WCAG AA compliant)

#### Nút War Mode (Nút khẩn cấp)
- ✅ Thiết kế giống "Emergency Button" - nút đỏ có hình quân sự
- ✅ Gradient từ #ff4444 → #dd0000
- ✅ Animation pulse xung quanh nút khi hover
- ✅ Title tooltip: "Chuyển đổi chế độ thời chiến"

---

### 5. **Tabs & Nội dung (Tabs & Content) 📑**

#### 5 Tab chính:
1. **Tổng quan** - Tóm tắt các hoạt động phòng không
2. **Bản đồ** - Sơ đồ radar với các khu vực phòng vệ
3. **Trách nhiệm** - Trách nhiệm công dân, học sinh, bối cảnh lịch sử
4. **Tài nguyên** - Các tài liệu, hướng dẫn, quy trình

#### Nội dung Modal:
- ✅ Click vào bất kỳ card nào để xem chi tiết
- ✅ Modal hiện dạng bullet points ngắn gọn
- ✅ Full text có sẵn để bạn đọc khi thuyết trình
- ✅ Nút "Xem Báo cáo Đầy đủ" cho các chi tiết mở rộng

---

### 6. **Hiệu ứng âm thanh (Audio Cues) 🔊**

#### Siren Sound:
- ✅ Sử dụng Web Audio API để tạo tiếng còi báo động
- ✅ Tần số: 800Hz ↔ 1200Hz (tần số báo động)
- ✅ Thời gian: 3-5 giây
- ✅ Volume tự động giảm dần (fade out)

#### Hoặc sử dụng file MP3:
Nếu bạn muốn âm thanh chuyên nghiệp hơn, tạo file `siren.mp3` và thay đổi code:
```javascript
// Trong hàm playSiren()
const audio = new Audio('siren.mp3');
audio.play();
```

---

### 7. **Nội dung động (Dynamic Content Swapping) 🔄**

#### Peace Mode ↔ War Mode:
Nội dung tự động thay đổi khi bạn bấm nút War Mode:

**Ví dụ:**
```
Peace Mode (Thời bình):
"Học tập kiến thức quốc phòng, tham gia diễn tập, đào hầm hào sẵn sàng."

War Mode (Thời chiến):
"Ngụy trang (đội mũ rơm, mặc áo tối màu), sơ tán khẩn cấp xuống hầm trú ẩn, tham gia cứu thương cứu sập."
```

---

## 🚀 Cách sử dụng trang web

### Trên máy tính (Desktop):
1. Mở file `index.html` bằng trình duyệt (Chrome, Firefox, Edge)
2. Bấm **"Bắt đầu"** hoặc chọn một trong 4 section để vào dashboard
3. Sử dụng các tính năng ở trên

### Trên bảng thuyết trình (Presentation):
1. **Toàn màn hình (F11)** để làm full screen
2. Dùng **bàn phím** để điều hướng (← → arrows)
3. Bấm **nút War Mode (🚨)** tại thời điểm thích hợp trong buổi thuyết trình
4. Dùng **Presenter Mode (📐)** khi cần giải thích chi tiết

---

## 🎮 Hướng dẫn sử dụng từng chế độ

### Chế độ Overview (Tổng quan):
- Xem 4 thẻ thông tin chính: Trinh sát, Sơ tán, Đánh địch, Khắc phục
- Bấm vào mỗi thẻ để xem chi tiết trong modal

### Chế độ Radar (Bản đồ):
- Quan sát radar quét và các khu vực phòng vệ
- Bấm vào các chấm đỏ (hotspot) để xem thông tin khu vực
- War Mode sẽ thêm các mục tiêu bổ sung

### Chế độ Objectives (Trách nhiệm):
- Xem 4 phần: Trách nhiệm công dân, học sinh, Lịch sử, Bài học
- Nội dung chi tiết được ẩn để bạn tự giải thích

### Chế độ Resources (Tài nguyên):
- 6 loại tài liệu: Khung pháp lý, Huấn luyện, Tài liệu lịch sử, v.v.
- Mỗi tài liệu có kích thước và loại (PDF, Video)

---

## 🔧 Công nghệ sử dụng

- **HTML5** - Cấu trúc semantic
- **CSS3** - Grid, Flexbox, Animation, Gradient
- **JavaScript (Vanilla)** - Web Audio API, DOM manipulation
- **Font Awesome 6.4** - Icons
- **Google Fonts** - Rajdhani & Roboto fonts

---

## 📱 Responsive Design

- ✅ Desktop (1920×1080 và lớn hơn)
- ✅ Laptop (1366×768)
- ✅ Tablet (768×1024) - Giao diện mobile-friendly
- ✅ Mobile (320×568) - Tối ưu cho điện thoại

---

## ⚙️ Tùy chỉnh

### Thay đổi âm thanh:
```javascript
// Trong hàm toggleWarMode()
playSiren(4); // Thay 4 bằng thời gian cần thiết (tính bằng giây)
```

### Thay đổi màu chế độ War:
```css
body.war-mode {
  --accent-green: #ff0000; /* Đỏ */
  --military-green: #8b0000; /* Đỏ đậm */
}
```

### Thêm nội dung War Mode:
Sử dụng data attributes:
```html
<p data-peace="Nội dung thời bình" data-war="Nội dung thời chiến">
```

---

## 🐛 Troubleshooting

### Âm thanh không phát:
- Kiểm tra **volume máy tính** có bật không
- Kiểm tra trình duyệt có cho phép âm thanh không (Chrome: Settings → Privacy → Sound)
- Thử **F12** → Console để xem lỗi

### Nút War Mode không hoạt động:
- Bấm nó lại 1 lần (toggle)
- Reload trang (Ctrl+R)
- Kiểm tra JavaScript console (F12)

### Modal không mở:
- Bấm Escape để reset
- Kiểm tra browser zoom (Ctrl+0)
- Thử trình duyệt khác

---

## 📚 Nội dung Giáo dục

### Các khái niệm chính:
1. **Trinh sát & Báo động** - Phát hiện mục tiêu, báo cáo, kích hoạt còi
2. **Sơ tán** - Di chuyển nhân dân an toàn
3. **Đánh địch** - Phòng thủ bằng vũ khí nhân dân
4. **Khắc phục** - Cứu sập, cứu thương, chữa cháy

### Trách nhiệm:
- **Công dân**: Chấp hành, tham gia tổ, giáo dục, hỗ trợ
- **Học sinh**: Học tập, xây công trình, sơ tán, giúp đỡ

### Bối cảnh lịch sử:
- **12 ngày đêm 1972** - B-52 ném bom Hà Nội
- **Toàn dân tham gia** - Cứu sập, cứu thương, khắc phục

---

## 📞 Hỗ trợ

Nếu có vấn đề:
1. Kiểm tra bảng điều khiển browser (F12 → Console)
2. Thử reload trang
3. Dùng trình duyệt khác (Chrome, Firefox)
4. Kiểm tra file index.html có bị hỏng không

---

## 📄 Giấy phép

Miễn phí sử dụng cho mục đích giáo dục.

---

**Trang web được nâng cấp để tương tác cao, hỗ trợ thuyết trình hiệu quả cho lớp học.**

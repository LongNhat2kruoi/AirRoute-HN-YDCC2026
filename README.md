# AirRoute HN — YDCC 2026

AirRoute HN là bản mẫu tương tác cho chủ đề *Urban Air-chitects* của YDCC 2026. Người dùng có thể so sánh thời gian di chuyển và mức phơi nhiễm bụi mịn PM2.5 giữa hai tuyến đường tại Hà Nội.

**Toàn bộ số liệu đều là mô phỏng.** Bản mẫu chạy trong trình duyệt, chưa kết nối dữ liệu quan trắc hay mô hình AI đã huấn luyện. Không dùng kết quả để dẫn đường hoặc đưa ra quyết định y tế.

## Thử một hành trình

1. Tại **Tổng quan**, nhấn **Thử chọn lộ trình**.
2. Chọn Cầu Giấy → Hoàn Kiếm, Thanh Xuân → Hai Bà Trưng hoặc Hà Đông → Đống Đa.
3. Chọn giờ khởi hành (07:00, 12:00, 17:30 hoặc 22:00) và phương tiện (xe máy xăng, xe máy điện, xe buýt hoặc xe đạp).
4. Chọn tuyến trên bản đồ hoặc thẻ so sánh. Nhấn vào điểm AQI để xem chi tiết. Biểu đồ và bảng bên dưới thể hiện dự báo PM2.5 mô phỏng trong sáu giờ tiếp theo.

Ví dụ, đi xe máy xăng từ Cầu Giấy đến Hoàn Kiếm lúc 07:00 mất 22 phút theo tuyến nhanh và 25 phút theo tuyến AirRoute AI. Mức phơi nhiễm mô phỏng giảm từ 22,1 xuống 14,3 µg·phút/m³, tương đương khoảng **35%**. Con số **32%** ở đầu trang là mục tiêu của dự án.

Bản mẫu còn có chế độ dành cho nhóm nhạy cảm, gợi ý di chuyển và ước tính CO₂ tránh được so với xe máy xăng. Thông báo và thao tác ghi nhận chuyến đi chỉ được mô phỏng trong phiên hiện tại.

## Điều hướng và chuyển động

- **Kiến trúc AI** mô tả bốn lớp dự kiến, từ thu thập dữ liệu đến đánh giá tác động. **Lộ trình 36h** trình bày các giai đoạn xây dựng MVP.
- Trên máy tính, dùng phím Tab để đến thanh điều hướng, sau đó dùng mũi tên trái/phải, Home hoặc End để chuyển trang. Trên màn hình nhỏ, mở menu ở góc phải.
- Nút tạm dừng trên thanh đầu trang điều khiển hiệu ứng nền. Khi thiết bị bật chế độ giảm chuyển động, nền tự dừng và nút này được ẩn.

## Chạy trên máy cá nhân

Dùng Node.js 22.12 trở lên trong dòng 22 hoặc Node.js 24 LTS và npm đi kèm. Dự án có sẵn `package-lock.json`, không cần máy chủ backend hay khóa API.

```bash
git clone https://github.com/LongNhat2kruoi/AirRoute-HN-YDCC2026.git
cd AirRoute-HN-YDCC2026
npm ci
npm run dev
```

Mở địa chỉ Vite in trong terminal, thường là http://localhost:5173.

## Kiểm tra và đóng gói

| Lệnh | Chức năng |
| --- | --- |
| `npm run lint` | Kiểm tra mã nguồn bằng ESLint |
| `npm test` | Chạy Vitest để kiểm tra phép tính mô phỏng và mã hóa tiếng Việt |
| `npm run build` | Tạo bản phát hành trong `dist/` |
| `npm run preview` | Xem bản đã đóng gói sau khi chạy build |

## Mã nguồn

Ứng dụng dùng React 19, Vite 6, Tailwind CSS 4, CSS và SVG. Biểu tượng sử dụng Lucide React, phông chữ Plus Jakarta Sans được đóng gói qua Fontsource.

| Tệp | Vai trò |
| --- | --- |
| [App.jsx](src/App.jsx) | Bố cục, điều hướng và điều khiển nền |
| [RouteDemo.jsx](src/components/RouteDemo.jsx), [HanoiMap.jsx](src/components/HanoiMap.jsx), [ForecastChart.jsx](src/components/ForecastChart.jsx) | So sánh hành trình, bản đồ minh họa và biểu đồ |
| [Breeze.jsx](src/components/Breeze.jsx), [Lucian.jsx](src/components/Lucian.jsx) | Phong cảnh Hà Nội, hiệu ứng nền và tương tác điều hướng |
| [Architecture.jsx](src/components/Architecture.jsx), [Roadmap.jsx](src/components/Roadmap.jsx) | Kiến trúc đề xuất và kế hoạch triển khai |
| [mockData.js](src/data/mockData.js) | Dữ liệu mẫu về tuyến đường, thời điểm, phương tiện và dự báo |
| [exposure.js](src/lib/exposure.js) | So sánh thời gian, mức phơi nhiễm và lượng CO₂ |

## GitHub Pages

[Workflow triển khai](.github/workflows/deploy.yml) chạy khi có thay đổi được đẩy lên `main` hoặc khi được kích hoạt thủ công. Workflow dùng Node.js 22, chạy `npm ci`, lint, kiểm thử và build trước khi triển khai `dist/`.

Để triển khai, bật GitHub Pages trong **Settings → Pages** và chọn **GitHub Actions** làm nguồn. Xem trạng thái và địa chỉ website trong bước `deploy` của [GitHub Actions](https://github.com/LongNhat2kruoi/AirRoute-HN-YDCC2026/actions/workflows/deploy.yml).

## Ghi nhận nguồn giao diện

Thanh điều hướng và nút chọn lộ trình được chuyển sang React từ [Tabs #416](https://lucianlabs.dev/uxui-prompt/#416) và [Magnetic arrow button #002](https://lucianlabs.dev/uxui-prompt/#002) của [Lucian UX/UI Prompt](https://github.com/Seokwoooo/lucian-uxui-prompt). Các thành phần này sử dụng [giấy phép MIT của Seokwoooo](public/lucian-LICENSE.txt).

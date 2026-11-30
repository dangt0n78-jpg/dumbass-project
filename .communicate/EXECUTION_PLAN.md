# EXECUTION PLAN (From Gemini Web Planning)

## Nguyên tắc thực thi (Tiết kiệm Quota)
Thực thi kế hoạch kỹ thuật dưới đây vào mã nguồn hiện tại:
- Bám sát phạm vi file và các bước đã liệt kê.
- Sau khi sửa xong, chạy đầy đủ các lệnh kiểm tra/test được nêu (hoặc test liên quan) và báo cáo kết quả thực tế.

---

## Mục tiêu thực thi
Xây dựng ứng dụng web tĩnh tra cứu toàn diện kiến thức C++ (Lý thuyết số, Syntax & STL, Hàm hay dùng, Tối ưu tránh TLE) với giao diện gọn gàng lấy cảm hứng từ YouTube, cỡ chữ lớn (18px) và khoảng cách chữ/dòng rộng dễ đọc.

## Phạm vi file cần tác động
- `package.json`: Tạo mới file cấu hình dự án `"type": "module"` với script chạy local server.
- `index.html`: Tạo mới khung giao diện chuẩn YouTube (Sticky Topbar, Collapsible Left Sidebar, Category Chips bar, Main Content Feed).
- `css/tokens.css`: Tạo mới hệ thống biến CSS cho Dark/Light theme, typography cỡ lớn (`18px` body, `16px` code, `line-height: 1.8`, `letter-spacing: 0.02em`).
- `css/layout.css`: Tạo mới bố cục Grid/Flexbox cho header, sidebar thu gọn, thanh chip và vùng nội dung chính.
- `css/components.css`: Tạo mới style cho thẻ kiến thức (Topic Card), khung code kèm nút Copy, badge độ phức tạp và trạng thái active.
- `data/number-theory.js`: Tạo mới dữ liệu kiến thức Lý thuyết số (Sàng nguyên tố Eratosthenes, Lũy thừa nhị phân, GCD/LCM & Euclid mở rộng, Nghịch đảo Modulo, Tổ hợp nCr mod p, Phân tích thừa số nguyên tố).
- `data/syntax-stl.js`: Tạo mới dữ liệu Syntax & STL (Template C++ thi đấu chuẩn, Vector, Set/Multiset, Map/Unordered_map, Priority Queue, Pair/Tuple & Custom Sort).
- `data/common-functions.js`: Tạo mới dữ liệu Hàm hay dùng (`sort`, `lower_bound`/`upper_bound`, `__gcd`, `__builtin_popcountll`, `next_permutation`, `memset`/`fill`, xử lý `string` & `stringstream`).
- `data/tle-optimization.js`: Tạo mới dữ liệu Tối ưu tránh TLE (Fast I/O, dùng `'\n'` thay `endl`, chống hack `unordered_map` bằng custom hash, truyền tham chiếu `const &`, ước lượng độ phức tạp `10^8` phép tính/giây).
- `data/index.js`: Tạo mới file tổng hợp và export `CATEGORIES` và `TOPICS`.
- `js/highlighter.js`: Tạo mới module escape HTML an toàn và tô màu cú pháp C++ thuần JS không phụ thuộc thư viện ngoài.
- `js/state.js`: Tạo mới module quản lý trạng thái lọc danh mục, từ khóa tìm kiếm, đóng/mở sidebar và theme.
- `js/render.js`: Tạo mới module render Sidebar mục lục, Category Chips và danh sách toàn bộ Topic Cards.
- `js/app.js`: Tạo mới entry point khởi tạo giao diện, xử lý sự kiện tìm kiếm realtime (`Ctrl+K`), copy clipboard, chuyển theme và IntersectionObserver scroll-spy.

## Các bước triển khai cụ thể
1. Tạo `package.json` với `"type": "module"` và script `"start": "npx --yes serve . -l 3000"`.
2. Tạo hệ thống CSS trong `css/tokens.css`, `css/layout.css`, `css/components.css`:
   - Đặt `--font-size-base: 18px`, `--line-height-base: 1.8`, `--letter-spacing-base: 0.02em`, `--font-size-code: 16px`, `--line-height-code: 1.7`.
   - Thiết lập theme mặc định là Dark mode dịu mắt (`#0f0f0f` nền chính, `#181818` nền card, `#f1f1f1` chữ chính) và hỗ trợ `[data-theme="light"]`.
   - Thiết kế layout kiểu YouTube: header cao `64px` cố định trên cùng (nút menu 3 gạch, logo, ô tìm kiếm bo tròn ở giữa, nút đổi theme), sidebar trái rộng `280px` có thể thu gọn, dải Category Chips dính ngay dưới header, và vùng đọc chính `max-width: 960px` hiển thị toàn bộ danh sách thẻ kiến thức theo chiều dọc để dễ cuộn đọc.
3. Tạo 4 module dữ liệu trong `data/number-theory.js`, `data/syntax-stl.js`, `data/common-functions.js`, `data/tle-optimization.js` và gộp tại `data/index.js`. Mỗi item phải có đủ: `id`, `category`, `title`, `complexity`, `summary`, `keyPoints` (mảng chuỗi), `code` (code C++ thực chiến đầy đủ), và `tags`.
4. Tạo `js/highlighter.js` xuất hàm `highlightCpp(code)`:
   - Thực hiện escape `&`, `<`, `>` thành `&amp;`, `&lt;`, `&gt;` trước tiên.
   - Tô màu chính xác comment (`//...`, `/*...*/`), chuỗi/ký tự, chỉ thị tiền xử lý (`#include`, `#define`), từ khóa C++ (`int`, `long`, `void`, `return`, `for`, `while`, `if`, `else`, `const`, `auto`, `struct`, `template`, `typename`, `using`, `namespace`), kiểu/container STL (`vector`, `set`, `map`, `unordered_map`, `priority_queue`, `pair`, `string`, `ll`), và hằng số.
5. Tạo `js/state.js`, `js/render.js`, và `js/app.js`:
   - `render.js` render toàn bộ `TOPICS` khớp với `activeCategory` và `searchQuery` lên màn hình chính (mặc định hiển thị tất cả kiến thức), kèm nút `Copy` trên từng block code và mục lục phân nhóm trên Sidebar.
   - `app.js` gắn sự kiện click trên Sidebar để cuộn mượt (`scrollIntoView({ behavior: 'smooth', block: 'start' })`) tới đúng thẻ kiến thức, cập nhật trạng thái active trên Sidebar bằng `IntersectionObserver`, hỗ trợ phím tắt `Ctrl+K` / `/` để focus ô tìm kiếm, và hiển thị phản hồi `"Đã copy!"` khi bấm nút Copy.
6. Tạo `index.html` kết nối các file CSS và `<script type="module" src="./js/app.js"></script>`.

## Ràng buộc & Edge cases cần giữ
- Bắt buộc escape toàn bộ ký tự `<`, `>`, `&` trong mã nguồn C++ trước khi chèn vào DOM để không làm vỡ thẻ HTML khi hiển thị `#include <bits/stdc++.h>` hoặc toán tử bitshift `<<`, `>>`.
- Cỡ chữ nội dung không được nhỏ hơn `18px`, khoảng cách dòng tối thiểu `1.75` và `letter-spacing` tối thiểu `0.015em` để đảm bảo dễ đọc.
- Không dùng thư viện bên ngoài qua CDN để đảm bảo trang hoạt động 100% offline.

## Lệnh kiểm tra / Verify sau khi sửa
- `node --check js/highlighter.js js/state.js js/render.js js/app.js data/index.js data/number-theory.js data/syntax-stl.js data/common-functions.js data/tle-optimization.js`
- `npx --yes serve . -l 3000`

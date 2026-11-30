# EXECUTION PLAN (From Gemini Web Planning)

## Nguyên tắc thực thi (Tiết kiệm Quota)
Thực thi kế hoạch kỹ thuật dưới đây vào mã nguồn hiện tại:
- Bám sát phạm vi file và các bước đã liệt kê.
- Sau khi sửa xong, chạy đầy đủ các lệnh kiểm tra/test được nêu (hoặc test liên quan) và báo cáo kết quả thực tế.

---

## Mục tiêu thực thi
Cập nhật logo trang web và favicon tab trình duyệt thành logo C++ chuẩn Wikipedia, bổ sung đầy đủ bộ học phần Lập trình C++ PTIT và Cấu trúc dữ liệu & Giải thuật (DSA PTIT), sau đó commit và push toàn bộ lên Git repository đã cấu hình.

## Phạm vi file cần tác động
- `assets/cpp-logo.svg`: Tạo mới file SVG chuẩn xác theo mẫu `ISO_C++_Logo.svg` của Wikipedia.
- `index.html`: Cập nhật `<link rel="icon">` cho tab trình duyệt và thẻ `<img>` logo trên thanh header trỏ tới `./assets/cpp-logo.svg`.
- `css/layout.css` & `css/components.css`: Tinh chỉnh kích thước `.brand-logo` (cao `34px`, giữ tỷ lệ) và đảm bảo Sidebar có `overflow-y: auto` cùng nhãn phân nhóm danh mục rõ ràng.
- `data/ptit-cpp-basic.js`: Tạo mới dữ liệu học phần **Lập trình C++ cơ bản (PTIT)**.
- `data/ptit-strings.js`: Tạo mới dữ liệu học phần **Xử lý xâu ký tự (PTIT)**.
- `data/ptit-arrays-pointers.js`: Tạo mới dữ liệu học phần **Mảng và Con trỏ (PTIT)**.
- `data/ptit-structs.js`: Tạo mới dữ liệu học phần **Cấu trúc và Mảng cấu trúc (PTIT)**.
- `data/ptit-oop.js`: Tạo mới dữ liệu học phần **Lớp và Đối tượng (PTIT)**.
- `data/ptit-sorting-searching.js`: Tạo mới dữ liệu học phần **Kỹ thuật sắp xếp và tìm kiếm (PTIT)**.
- `data/ptit-dsa-core.js`: Tạo mới dữ liệu tổng hợp **DSA PTIT** (Sinh kế tiếp, Quay lui & Nhánh cận, Tham lam, Chia để trị, Quy hoạch động, Stack/Queue/Deque, Đồ thị DFS/BFS & Cây nhị phân/BST).
- `data/index.js`: Import và đăng ký toàn bộ 7 module mới vào `CATEGORIES` và `TOPICS` (kèm thuộc tính `group` để phân tách nhóm `C++ Thi Đấu` và `Lộ Trình C++ & DSA PTIT`).
- `js/render.js`: Cập nhật hàm render Sidebar để hiển thị tiêu đề phân nhóm (`group`) giữa cụm kiến thức thi đấu và cụm học phần PTIT, đồng thời giữ nguyên cơ chế hiển thị toàn bộ thẻ kiến thức ở vùng đọc chính.

## Các bước triển khai cụ thể
1. Kiểm tra `git status` và `git remote -v` để nắm trạng thái diff hiện tại và xác nhận branch/remote đang kết nối.
2. Tạo thư mục `assets/` và tạo file `assets/cpp-logo.svg` với mã SVG chính xác của logo C++ Wikipedia:
   ```xml
   <svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" viewBox="0 0 306 344">
     <path fill="#00599C" d="M165.4 3.4a25 25 0 0 0-24.8 0L12.4 77.4A25 25 0 0 0 0 99v146a25 25 0 0 0 12.4 21.6l128.2 74a25 25 0 0 0 24.8 0l128.2-74A25 25 0 0 0 306 245V99a25 25 0 0 0-12.4-21.6L165.4 3.4z"/>
     <path fill="#659AD2" d="M165.4 3.4a25 25 0 0 0-24.8 0L12.4 77.4A25 25 0 0 0 0 99v146c0 4.2 1.1 8.3 3.1 11.9L153 172 302.9 87.1A24.8 24.8 0 0 0 293.6 77.4L165.4 3.4z"/>
     <path fill="#004482" d="M3.1 256.9a25 25 0 0 0 9.3 9.7l128.2 74a25 25 0 0 0 24.8 0l128.2-74a25 25 0 0 0 9.3-9.7L153 172 3.1 256.9z"/>
     <path fill="#FFFFFF" d="M241.3 121A102 102 0 1 0 241.3 223L197.2 197.5A51 51 0 1 1 197.2 146.5Z"/>
     <path fill="#FFFFFF" d="M215 166.3h34v11.4h-34zm11.3-11.3h11.4v34h-11.4zm30.7 11.3h34v11.4h-34zm11.3-11.3h11.4v34h-11.4z"/>
   </svg>
Cập nhật index.html:Thêm <link rel="icon" type="image/svg+xml" href="./assets/cpp-logo.svg" /> trong <head>.Thay icon logo cũ trong .topbar bằng <img src="./assets/cpp-logo.svg" alt="C++ Logo" class="brand-logo" /> đi kèm tên trang web.Tạo 7 file dữ liệu trong data/ tuân thủ nghiêm ngặt schema { id, category, title, complexity, summary, keyPoints, code, tags }:data/ptit-cpp-basic.js: Kiểu dữ liệu & chống tràn số 1LL, Vòng lặp & xử lý đa bộ test while(t--), Hàm & truyền tham chiếu, Đệ quy cơ bản.data/ptit-strings.js: Nhập xâu chuẩn với cin.ignore() + getline, Chuẩn hóa họ tên & tách từ bằng stringstream, Đếm tần suất ký tự & Xâu đối xứng, Cộng/Trừ/Chia dư số nguyên lớn bằng string.data/ptit-arrays-pointers.js: Mảng đánh dấu & Mảng cộng dồn 1D/2D, Thuật toán Kadane, Ma trận xoắn ốc & Xoay ma trận 90 độ, Con trỏ & Cấp phát động new/delete[].data/ptit-structs.js: Khai báo struct (Phân số, Sinh viên, Thí sinh) & chuẩn hóa dữ liệu, Mảng cấu trúc & Sắp xếp đa tiêu chí bằng nạp chồng operator<.data/ptit-oop.js: class, Đóng gói private/public & Constructor, Nạp chồng toán tử nhập/xuất/cộng/so sánh (>>, <<, +, <), Kế thừa cơ bản.data/ptit-sorting-searching.js: Các thuật toán sắp xếp cơ bản (Interchange, Selection, Bubble, Insertion Sort), Merge Sort & Quick Sort, Tìm kiếm nhị phân (Binary Search, lower_bound, upper_bound), Chặt nhị phân trên đáp án (Binary Search on Answer).data/ptit-dsa-core.js: Thuật toán Sinh kế tiếp (nhị phân, tổ hợp, hoán vị), Quay lui & Nhánh cận (N-Queens, Mê cung, TSP), Giải thuật Tham lam (Đổi tiền, Sắp xếp công việc, Nối dây), Chia để trị & Lũy thừa ma trận tính Fibonacci $O(\log N)$, Quy hoạch động (Cái túi 0/1, LIS, LCS, Tổng tập con), Ngăn xếp & Hàng đợi (Dấu ngoặc đúng, Biểu thức hậu tố, Next Greater Element, Sliding Window Deque), Đồ thị (DFS, BFS, thành phần liên thông, đường đi) & Cây nhị phân (NLR/LNR/LRN, BST).Cập nhật data/index.js và js/render.js để nạp toàn bộ 7 danh mục mới vào CATEGORIES và TOPICS, hiển thị nhóm danh mục trên Sidebar và giữ nguyên cỡ chữ lớn (18px), khoảng cách dòng rộng (1.8).Chạy kiểm tra cú pháp toàn bộ file JS và kiểm tra giao diện trên trình duyệt, sau đó thực hiện git add ., git commit -m "feat: update Wikipedia C++ logo and add PTIT C++ & DSA curriculum", và git push lên remote repository đã cấu hình.Ràng buộc & Edge cases cần giữGiữ nguyên hệ thống typography cỡ lớn (18px body, 16px code, line-height: 1.8, letter-spacing: 0.02em) và phong cách UI YouTube hiện có, không làm hỏng Dark/Light mode.Mọi đoạn code C++ mới đều đi qua highlightCpp() trong js/highlighter.js nên tuyệt đối không tự ý escape HTML sẵn trong chuỗi code của file data/*.js (để tránh lỗi double-escape &amp;lt;).Đảm bảo git push thành công lên remote repo đã thiết lập trước đó; nếu có thay đổi chưa commit từ phiên trước thì kiểm tra diff sạch sẽ trước khi commit.Lệnh kiểm tra / Verify sau khi sửanode --check js/highlighter.js js/state.js js/render.js js/app.js data/index.js data/number-theory.js data/syntax-stl.js data/common-functions.js data/tle-optimization.js data/ptit-cpp-basic.js data/ptit-strings.js data/ptit-arrays-pointers.js data/ptit-structs.js data/ptit-oop.js data/ptit-sorting-searching.js data/ptit-dsa-core.jsgit status && git push

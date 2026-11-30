# EXECUTION PLAN (From Gemini Web Planning)

## Nguyên tắc thực thi (Tiết kiệm Quota)
Thực thi kế hoạch kỹ thuật dưới đây vào mã nguồn hiện tại:
- Bám sát phạm vi file và các bước đã liệt kê.
- Sau khi sửa xong, chạy đầy đủ các lệnh kiểm tra/test được nêu (hoặc test liên quan) và báo cáo kết quả thực tế.

---

## Mục tiêu thực thi
Mở rộng layout vùng nội dung chính kéo giãn hết chiều ngang bên phải, bổ sung khung Terminal mô phỏng quá trình biên dịch/chạy từng bước dưới mỗi hướng dẫn, thêm hình ảnh/sơ đồ minh họa trực quan cho các chủ đề kiến thức, và push toàn bộ lên Git repository không lỗi.

## Phạm vi file cần tác động
- `css/layout.css`: Gỡ bỏ giới hạn `max-width` cố định (như `960px`) trên `.main-content`, `.content-wrapper`, `.topics-feed` để nội dung và chữ trải đều toàn bộ chiều rộng bên phải Sidebar.
- `css/components.css`: Cập nhật `.topic-card` thành `width: 100%; max-width: none;`, bổ sung style cho `.topic-visual` (khung ảnh minh họa) và `.terminal-window` (giao diện terminal tối màu kèm nút Replay Trace, badge Stdin/Trace/Stdout).
- `assets/diagrams/*.svg` (và/hoặc `.png`): Tạo và/hoặc tải về bộ sơ đồ minh họa kỹ thuật cho các chủ đề trọng tâm (Sàng nguyên tố, Lũy thừa nhị phân, Con trỏ & Bộ nhớ Stack/Heap, Mảng cộng dồn, Danh sách liên kết/Stack/Queue, Sắp xếp Merge/Quick Sort, Tìm kiếm nhị phân, Cây nhị phân/BST, Đồ thị DFS/BFS, Bảng Quy hoạch động, OOP Kế thừa).
- `js/highlighter.js`: Đảm bảo hàm `escapeHtml(str)` được `export` công khai để tái sử dụng cho nội dung Terminal.
- `data/number-theory.js`, `data/syntax-stl.js`, `data/common-functions.js`, `data/tle-optimization.js`, `data/ptit-cpp-basic.js`, `data/ptit-strings.js`, `data/ptit-arrays-pointers.js`, `data/ptit-structs.js`, `data/ptit-oop.js`, `data/ptit-sorting-searching.js`, `data/ptit-dsa-core.js`: Bổ sung trường `terminal` (gồm `command`, `input`, `trace`, `output`) cho **tất cả** các topic, và bổ sung trường `visual` (`src`, `alt`, `caption`) cho các chủ đề trực quan/thuật toán/cấu trúc dữ liệu.
- `js/render.js`: Cập nhật hàm render mỗi `.topic-card` để hiển thị khung `.topic-visual` (nếu topic có `visual`) và khối `.terminal-window` ngay bên dưới khối code C++.
- `js/app.js`: Bổ sung event listener xử lý nút `.btn-replay-terminal` để chạy hiệu ứng từng dòng `trace` khi người dùng bấm chạy lại.

## Các bước triển khai cụ thể
1. **Chỉnh sửa Layout Full-Width (`css/layout.css` & `css/components.css`)**:
   - Kiểm tra tất cả các selector giới hạn chiều rộng trong `css/layout.css` và `css/components.css` (ví dụ `.main-content`, `.topics-container`, `.topic-card`), đổi sang `width: 100%; max-width: 100%;` với `padding` hai bên hợp lý (`24px`) để chữ và thẻ kiến thức trải hết sang phần trống bên phải màn hình, hoạt động tốt cả khi Sidebar mở (`280px`) lẫn thu gọn.
2. **Tạo và tải bộ hình ảnh minh họa (`assets/diagrams/`)**:
   - Tạo thư mục `assets/diagrams/`.
   - Tải các sơ đồ thuật toán chuẩn từ Wikimedia Commons (dùng `curl -fL` và kiểm tra file hợp lệ, không phải trang lỗi HTML) hoặc vẽ các sơ đồ SVG kỹ thuật độ nét cao, nền tối hài hòa với giao diện (tối thiểu 15–20 sơ đồ bao phủ Lý thuyết số, Con trỏ/Mảng, STL containers, Sắp xếp, Tìm kiếm nhị phân, Quay lui, Quy hoạch động, Stack/Queue, Đồ thị DFS/BFS, Cây BST, OOP).
3. **Cập nhật `js/highlighter.js`, `js/render.js` và `js/app.js`**:
   - Export `escapeHtml` từ `js/highlighter.js`.
   - Trong `js/render.js`, khi render từng topic card:
     - Nếu có `topic.visual`, render khối `<figure class="topic-visual"><img src="..." alt="..." loading="lazy" onerror="this.closest('.topic-visual').style.display='none'"><figcaption>...</figcaption></figure>`.
     - Nếu có `topic.terminal`, render khối `<div class="terminal-window">` ngay dưới khung code, bao gồm thanh tiêu đề terminal (`bash — C++ Execution`), nút `<button class="btn-replay-terminal" type="button">▶ Chạy lại</button>`, dòng lệnh `$ {command}`, khối `Input (Stdin)`, danh sách các bước thực thi `Execution Trace` (diễn giải chi tiết giá trị biến/bộ nhớ thay đổi thế nào), và khối `Output (Stdout)`. Toàn bộ chuỗi trong terminal bắt buộc phải đi qua `escapeHtml()`.
   - Trong `js/app.js`, thêm event delegation cho `.btn-replay-terminal`: tạm ẩn các dòng `.trace-line` của terminal đó rồi hiển thị tuần tự từng dòng mỗi `220ms` kèm hiệu ứng highlight dòng đang chạy.
4. **Cập nhật toàn bộ 11 file dữ liệu trong `data/*.js`**:
   - Bổ sung object `terminal: { command, input, trace: [...], output }` sát thực tế, dễ hiểu cho mọi bài trong cả 11 file dữ liệu.
   - Gắn `visual: { src, alt, caption }` trỏ đúng tới các file đã tạo trong `assets/diagrams/` cho các chủ đề tương ứng.
5. **Kiểm tra toàn diện & Push Git**:
   - Chạy `node --check` trên toàn bộ file JS.
   - Viết một lệnh kiểm tra nhanh bằng Node.js để xác nhận 100% đường dẫn `visual.src` trong `data/*.js` đều tồn tại thực tế trên ổ đĩa và mọi topic đều có `terminal`.
   - Thực hiện `git status`, `git add .`, `git commit -m "feat: full-width layout, step-by-step execution terminals, and visual diagrams"`, và `git push`.

## Ràng buộc & Edge cases cần giữ
- Tuyệt đối không tự ý escape HTML trong chuỗi dữ liệu của `data/*.js`; việc escape HTML cho code và terminal phải do `js/highlighter.js` đảm nhận tập trung để tránh lỗi hiển thị `&amp;lt;`.
- Mọi ảnh trong `visual.src` phải là đường dẫn cục bộ `./assets/diagrams/...` đã được xác minh tồn tại và không rỗng, kèm handler `onerror` ẩn gọn gàng để đảm bảo 0% lỗi vỡ ảnh trên trình duyệt.
- Giữ nguyên cỡ chữ lớn (`18px` body, `16px` code) và khoảng cách dòng rộng (`1.8`) đã thiết lập trước đó.

## Lệnh kiểm tra / Verify sau khi sửa
- `node --check js/highlighter.js js/state.js js/render.js js/app.js data/index.js data/number-theory.js data/syntax-stl.js data/common-functions.js data/tle-optimization.js data/ptit-cpp-basic.js data/ptit-strings.js data/ptit-arrays-pointers.js data/ptit-structs.js data/ptit-oop.js data/ptit-sorting-searching.js data/ptit-dsa-core.js`
- `node --input-type=module -e "import fs from 'fs'; import { TOPICS } from './data/index.js'; const missingImg = TOPICS.filter(t => t.visual && !fs.existsSync(t.visual.src)); const missingTerm = TOPICS.filter(t => !t.terminal || !t.terminal.trace?.length); console.log({ total: TOPICS.length, missingImg: missingImg.map(t=>t.id), missingTerm: missingTerm.map(t=>t.id) }); if (missingImg.length || missingTerm.length) process.exit(1);"`
- `git status && git add . && git commit -m "feat: full-width layout, execution trace terminals, and visual diagrams" && git push`

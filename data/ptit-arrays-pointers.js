export const ptitArraysPointersTopics = [
  {
    id: 'ptit-arr-freq-prefix-sum',
    category: 'ptit-arrays-pointers',
    title: 'Mảng đánh dấu & Mảng cộng dồn 1D / 2D',
    complexity: 'Tiền xử lý O(N) / O(N*M), Truy vấn O(1)',
    summary:
      'Kỹ thuật đếm tần suất phần tử không dùng map và trả lời tức thời tổng đoạn [L, R] hoặc tổng hình chữ nhật con trên ma trận.',
    keyPoints: [
      'Mảng đánh dấu `cnt[x]` áp dụng khi `0 <= x <= 10^6`: đếm số lần xuất hiện, tìm phần tử lặp đầu tiên, hoặc sắp xếp đếm phân phối.',
      'Mảng cộng dồn 1D (1-indexed): `pref[i] = pref[i - 1] + a[i]`, tổng đoạn `[L, R]` là `pref[R] - pref[L - 1]` trong `O(1)`.',
      'Mảng cộng dồn 2D (1-indexed): `p[i][j] = a[i][j] + p[i-1][j] + p[i][j-1] - p[i-1][j-1]`, tổng hình chữ nhật `(r1, c1)..(r2, c2)` là `p[r2][c2] - p[r1-1][c2] - p[r2][c1-1] + p[r1-1][c1-1]`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // 1D Prefix Sum (1-indexed)
    int n = 5;
    vector<ll> a = {0, 2, 4, 1, 7, 3};
    vector<ll> pref(n + 1, 0);
    for (int i = 1; i <= n; ++i) pref[i] = pref[i - 1] + a[i];
    cout << "Sum [2..4] = " << (pref[4] - pref[1]) << '\\n';

    // 2D Prefix Sum (1-indexed)
    int R = 2, C = 3;
    vector<vector<ll>> g = {
        {0, 0, 0, 0},
        {0, 1, 2, 3},
        {0, 4, 5, 6}
    };
    vector<vector<ll>> p(R + 1, vector<ll>(C + 1, 0));
    for (int i = 1; i <= R; ++i) {
        for (int j = 1; j <= C; ++j) {
            p[i][j] = g[i][j] + p[i - 1][j] + p[i][j - 1] - p[i - 1][j - 1];
        }
    }
    int r1 = 1, c1 = 2, r2 = 2, c2 = 3;
    ll rect = p[r2][c2] - p[r1 - 1][c2] - p[r2][c1 - 1] + p[r1 - 1][c1 - 1];
    cout << "Rect sum = " << rect << '\\n';
    return 0;
}`,
    tags: ['ptit', 'arrays', 'prefix-sum', 'frequency-array'],
    visual: {
      src: './assets/diagrams/prefix-sum-2d.svg',
      alt: 'Sơ đồ bao hàm - loại trừ trong Mảng cộng dồn 2D',
      caption: 'Công thức 4 góc p[r2][c2] - p[r1-1][c2] - p[r2][c1-1] + p[r1-1][c1-1] cho kết quả trong O(1).'
    },
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(a = [2, 4, 1, 7, 3] | g = [[1,2,3],[4,5,6]], truy vấn (1,2)..(2,3))',
      trace: [
        'Mảng cộng dồn 1D: pref = [0, 2, 6, 7, 14, 17] -> Sum [2..4] = pref[4] - pref[1] = 14 - 2 = 12.',
        'Mảng cộng dồn 2D: p[2][3] = 21, p[0][3] = 0, p[2][1] = 5, p[0][1] = 0.',
        'Rect sum (1,2)..(2,3) = 21 - 0 - 5 + 0 = 16 (chính là 2 + 3 + 5 + 6).'
      ],
      output: 'Sum [2..4] = 12\nRect sum = 16'
    }
  },
  {
    id: 'ptit-arr-kadane',
    category: 'ptit-arrays-pointers',
    title: 'Thuật toán Kadane (Tổng dãy con liên tiếp lớn nhất)',
    complexity: 'O(N)',
    summary:
      'Tìm tổng lớn nhất của một dãy con liên tiếp khác rỗng chỉ trong một lượt duyệt tuyến tính.',
    keyPoints: [
      'Tại vị trí `i`, tổng lớn nhất kết thúc tại `i` là `cur = max(a[i], cur + a[i])`.',
      'Cập nhật đáp án toàn cục `best = max(best, cur)` — khởi tạo `cur = best = a[0]` để xử lý đúng cả trường hợp MỌI phần tử đều âm!',
      'Dùng kiểu `long long` vì tổng dãy con có thể vượt quá `int` dù mỗi phần tử `|a[i]| <= 10^9`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

ll maxSubarraySum(const vector<ll> &a) {
    ll cur = a[0], best = a[0];
    for (size_t i = 1; i < a.size(); ++i) {
        cur = max(a[i], cur + a[i]);
        best = max(best, cur);
    }
    return best;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<ll> a = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    cout << "Max subarray sum = " << maxSubarraySum(a) << '\\n'; // 6
    return 0;
}`,
    tags: ['ptit', 'arrays', 'kadane', 'subarray'],
    visual: {
      src: './assets/diagrams/kadane-subarray.svg',
      alt: 'Diễn biến giá trị cur và best trong thuật toán Kadane',
      caption: 'Tại mỗi phần tử, chọn nối tiếp dãy trước (cur + a[i]) hoặc bắt đầu dãy mới (a[i]).'
    },
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(a = {-2, 1, -3, 4, -1, 2, 1, -5, 4})',
      trace: [
        'Khởi tạo cur = -2, best = -2.',
        'i = 1 (1): cur = max(1, -1) = 1, best = 1; i = 2 (-3): cur = -2.',
        'i = 3 (4): cur = max(4, 2) = 4, best = 4; i = 4 (-1): cur = 3.',
        'i = 5 (2): cur = 5, best = 5; i = 6 (1): cur = 6, best = 6.',
        'i = 7 (-5): cur = 1; i = 8 (4): cur = 5 -> kết quả best = 6.'
      ],
      output: 'Max subarray sum = 6'
    }
  },
  {
    id: 'ptit-arr-spiral-rotate-matrix',
    category: 'ptit-arrays-pointers',
    title: 'Ma trận xoắn ốc & Xoay ma trận 90 độ',
    complexity: 'O(N * M)',
    summary:
      'Hai dạng bài thao tác ma trận kinh điển trong lập trình C++ PTIT: duyệt biên thu hẹp 4 hướng và biến đổi tọa độ xoay ma trận.',
    keyPoints: [
      'Duyệt xoắn ốc dùng 4 biên `top`, `bottom`, `left`, `right`: đi phải (`top++`), đi xuống (`right--`), kiểm tra `if (top <= bottom)` rồi đi trái (`bottom--`), kiểm tra `if (left <= right)` rồi đi lên (`left++`).',
      'Xoay ma trận vuông `N x N` theo chiều kim đồng hồ 90 độ (In-place): Bước 1 chuyển vị (`swap(a[i][j], a[j][i])` với `j > i`), Bước 2 đảo ngược từng hàng (`reverse(all(a[i]))`).',
      'Nếu xoay ngược chiều kim đồng hồ 90 độ: chuyển vị rồi đảo ngược từng cột (hoặc đảo từng hàng trước khi chuyển vị).'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

vector<int> spiralOrder(const vector<vector<int>> &mat) {
    vector<int> res;
    if (mat.empty()) return res;
    int top = 0, bottom = (int)mat.size() - 1;
    int left = 0, right = (int)mat[0].size() - 1;

    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; ++c) res.push_back(mat[top][c]);
        ++top;
        for (int r = top; r <= bottom; ++r) res.push_back(mat[r][right]);
        --right;
        if (top <= bottom) {
            for (int c = right; c >= left; --c) res.push_back(mat[bottom][c]);
            --bottom;
        }
        if (left <= right) {
            for (int r = bottom; r >= top; --r) res.push_back(mat[r][left]);
            ++left;
        }
    }
    return res;
}

void rotate90Clockwise(vector<vector<int>> &a) {
    int n = (int)a.size();
    for (int i = 0; i < n; ++i) {
        for (int j = i + 1; j < n; ++j) swap(a[i][j], a[j][i]);
    }
    for (int i = 0; i < n; ++i) {
        reverse(a[i].begin(), a[i].end());
    }
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<vector<int>> a = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    for (int x : spiralOrder(a)) cout << x << ' ';
    cout << '\\n';
    rotate90Clockwise(a);
    cout << "Top-left after rotate: " << a[0][0] << '\\n'; // 7
    return 0;
}`,
    tags: ['ptit', 'matrix', 'spiral', 'rotate'],
    visual: {
      src: './assets/diagrams/spiral-rotate-matrix.svg',
      alt: 'Sơ đồ duyệt xoắn ốc 4 biên và xoay ma trận 90 độ in-place',
      caption: 'Thu hẹp 4 biên (top, bottom, left, right) cho xoắn ốc; chuyển vị rồi đảo từng hàng để xoay 90°.'
    },
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(a = [[1,2,3],[4,5,6],[7,8,9]])',
      trace: [
        'spiralOrder: biên ngoài đi 1 2 3 -> 6 9 -> 8 7 -> 4, tâm còn lại 5.',
        'rotate90Clockwise Bước 1 (chuyển vị): hàng 0 thành [1, 4, 7], hàng 1 [2, 5, 8], hàng 2 [3, 6, 9].',
        'rotate90Clockwise Bước 2 (đảo mỗi hàng): hàng 0 thành [7, 4, 1] -> a[0][0] = 7.'
      ],
      output: '1 2 3 6 9 8 7 4 5\nTop-left after rotate: 7'
    }
  },
  {
    id: 'ptit-ptr-dynamic-memory',
    category: 'ptit-arrays-pointers',
    title: 'Con trỏ & Cấp phát động (new / delete[])',
    complexity: 'O(N)',
    summary:
      'Hiểu bản chất địa chỉ bộ nhớ, toán tử * / &, con trỏ với mảng và quy tắc giải phóng bộ nhớ chống rò rỉ (Memory Leak).',
    keyPoints: [
      'Toán tử `&x` lấy địa chỉ của biến `x`; `*p` truy xuất giá trị tại địa chỉ mà con trỏ `p` đang giữ.',
      'Cấp phát mảng động `int *arr = new int[n];` luôn phải đi kèm `delete[] arr; arr = nullptr;` (tránh dùng `delete arr` thiếu `[]`).',
      'Khởi tạo con trỏ chưa dùng bằng `nullptr` thay vì để con trỏ treo (dangling pointer).',
      'Trong thi đấu thuật toán, ưu tiên dùng `std::vector` hoặc `std::unique_ptr` để tự động quản lý bộ nhớ an toàn hơn.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int x = 10;
    int *p = &x;
    *p = 25; // Thay đổi trực tiếp giá trị của x

    int n = 5;
    int *arr = new int[n];
    for (int i = 0; i < n; ++i) *(arr + i) = (i + 1) * 10;

    for (int i = 0; i < n; ++i) cout << arr[i] << ' ';
    cout << "\\nx = " << x << '\\n';

    delete[] arr;
    arr = nullptr;
    return 0;
}`,
    tags: ['ptit', 'pointers', 'dynamic-memory', 'new-delete'],
    visual: {
      src: './assets/diagrams/pointers-stack-heap.svg',
      alt: 'Phân bố bộ nhớ Stack và Heap với con trỏ new/delete[]',
      caption: 'Con trỏ trên Stack giữ địa chỉ vùng nhớ cấp phát động new int[5] trên Heap và cần delete[] sau khi dùng.'
    },
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(x = 10, *p = &x, n = 5)',
      trace: [
        'p giữ địa chỉ của x; gán *p = 25 làm x đổi trực tiếp từ 10 thành 25.',
        'new int[5] cấp phát 5 phần tử int trên Heap; gán *(arr + i) = (i + 1) * 10.',
        'In 10 20 30 40 50 và x = 25.',
        'Gọi delete[] arr; arr = nullptr; giải phóng vùng Heap an toàn, không rò rỉ bộ nhớ.'
      ],
      output: '10 20 30 40 50\nx = 25'
    }
  }
];

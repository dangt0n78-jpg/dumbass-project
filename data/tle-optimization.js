export const tleOptimizationTopics = [
  {
    id: 'tle-fast-io',
    category: 'tle-optimization',
    title: 'Fast I/O (Tăng tốc nhập xuất dữ liệu lớn)',
    complexity: 'Giảm thời gian I/O gấp 5-10 lần',
    summary:
      'Ngắt đồng bộ hóa giữa C++ streams (cin/cout) và C stdio (scanf/printf) để tránh TLE ở các bài có N >= 10^5 dòng nhập xuất.',
    keyPoints: [
      'Luôn đặt 2 dòng `ios_base::sync_with_stdio(false);` và `cin.tie(nullptr);` ngay đầu hàm `main()`.',
      'Khi đã tắt `sync_with_stdio(false)`, TUYỆT ĐỐI KHÔNG trộn lẫn `cin/cout` với `scanf/printf` hoặc `getchar/puts` vì thứ tự đệm sẽ bị xáo trộn.',
      'Với bài tương tác (Interactive Problems), KHÔNG tắt hoặc phải gọi `cout.flush()` / `endl` sau mỗi truy vấn để tránh treo (Idleness Limit Exceeded).'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    // Tắt đồng bộ với stdio của C
    ios_base::sync_with_stdio(false);
    // Tháo ràng buộc tự động flush cout trước mỗi lần gọi cin
    cin.tie(nullptr);

    int n;
    if (cin >> n) {
        long long total = 0, x;
        for (int i = 0; i < n; ++i) {
            cin >> x;
            total += x;
        }
        cout << total << '\\n';
    }
    return 0;
}`,
    tags: ['fast-io', 'tle', 'cin', 'cout'],
    visual: {
      src: './assets/diagrams/fast-io-buffer.svg',
      alt: 'So sánh cơ chế đệm I/O mặc định và Fast I/O',
      caption: 'sync_with_stdio(false) + cin.tie(nullptr) gom dữ liệu vào buffer thay vì flush liên tục.'
    },
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '4\n1000000 2000000 3000000 4000000',
      trace: [
        'Tắt đồng bộ với scanf/printf; tháo liên kết tự động flush cout trước cin.',
        'Đọc n = 4 từ buffer nội bộ mà không gọi flush.',
        'Cộng dồn 4 số thành total = 10000000 và ghi ra stdout bằng \'\\n\'.'
      ],
      output: '10000000'
    }
  },
  {
    id: 'tle-newline-vs-endl',
    category: 'tle-optimization',
    title: "Dùng '\\n' thay cho std::endl",
    complexity: 'Tránh hàng trăm nghìn lần flush buffer',
    summary:
      'std::endl không chỉ xuống dòng mà còn ép hệ điều hành xả bộ đệm (flush) ngay lập tức, là nguyên nhân phổ biến gây TLE âm thầm.',
    keyPoints: [
      'In `10^5` dòng bằng `endl` thực hiện `10^5` lời gọi hệ thống (system call), có thể tốn hơn `1-2 giây` dù thuật toán chỉ chạy `0.05 giây`.',
      'Thay thế toàn bộ bằng ký tự `\'\\n\'` (hoặc chuỗi `"\\n"`): dữ liệu được gom vào buffer và ghi một lần cực nhanh.',
      'Chỉ dùng `endl` khi làm bài Interactive cần gửi truy vấn đi ngay lập tức.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int n = 100000;
    // TRÁNH:
    // for (int i = 0; i < n; ++i) cout << i << endl; // Rất chậm!

    // NÊN DÙNG:
    for (int i = 0; i < n; ++i) {
        cout << i << '\\n';
    }
    return 0;
}`,
    tags: ['endl', 'newline', 'tle', 'io'],
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(n = 100000 dòng output)',
      trace: [
        'Mỗi lần cout << i << \'\\n\' ghi vào bộ đệm người dùng (user-space buffer).',
        'Chỉ khi bộ đệm đầy (thường 4KB-8KB) hoặc kết thúc main(), hệ thống mới flush 1 lần.',
        'Thời gian chạy giảm từ >1.2s (nếu dùng endl) xuống ~0.02s với 10^5 dòng.'
      ],
      output: '0\n1\n2\n...\n99999'
    }
  },
  {
    id: 'tle-custom-hash',
    category: 'tle-optimization',
    title: 'Chống hack unordered_map bằng Custom Hash (splitmix64)',
    complexity: 'O(1) ổn định, không bị ép thành O(N^2)',
    summary:
      'Hàm băm mặc định của std::unordered_map trong GCC rất đơn giản nên dễ bị test anti-hash đánh sập lên O(N^2) trên Codeforces.',
    keyPoints: [
      'GCC dùng hàm băm đồng nhất (`hash(x) == x` mod số nguyên tố cố định); kẻ tấn công chỉ cần tạo các số chia hết cho `126271` hoặc `107897` để gây xung đột toàn bộ.',
      'Sử dụng hàm băm `splitmix64` trộn với seed ngẫu nhiên từ `chrono::steady_clock::now().time_since_epoch().count()` để không thể đoán trước.',
      'Ngoài ra, nếu cần bảng băm nhanh hơn nữa trên GCC, có thể cân nhắc `gp_hash_table` (PBDS) kết hợp cùng `custom_hash`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

struct CustomHash {
    static uint64_t splitmix64(uint64_t x) {
        x += 0x9e3779b97f4a7c15ULL;
        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
        x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
        return x ^ (x >> 31);
    }

    size_t operator()(uint64_t x) const {
        static const uint64_t FIXED_RANDOM =
            chrono::steady_clock::now().time_since_epoch().count();
        return splitmix64(x + FIXED_RANDOM);
    }
};

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    unordered_map<long long, int, CustomHash> safeMap;
    safeMap.reserve(1024);
    safeMap.max_load_factor(0.25f);

    safeMap[1000000000007LL] = 42;
    cout << safeMap[1000000000007LL] << '\\n';
    return 0;
}`,
    tags: ['unordered_map', 'custom-hash', 'splitmix64', 'anti-hash', 'tle'],
    visual: {
      src: './assets/diagrams/unordered-hash.svg',
      alt: 'So sánh phân bố bucket khi bị anti-hash vs CustomHash splitmix64',
      caption: 'splitmix64 trộn khóa với seed thời gian thực giúp tránh xung đột bucket có chủ đích.'
    },
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(key = 1000000000007, value = 42)',
      trace: [
        'Khởi tạo FIXED_RANDOM một lần từ chrono::steady_clock lúc chạy chương trình.',
        'Đặt reserve(1024) và max_load_factor(0.25f) để giảm tối đa va chạm trong bảng băm.',
        'Gọi CustomHash::splitmix64(1000000000007 + FIXED_RANDOM) phân tán ngẫu nhiên khóa vào bucket.',
        'Truy cập safeMap[1000000000007LL] trả về 42 trong O(1).'
      ],
      output: '42'
    }
  },
  {
    id: 'tle-pass-by-const-ref',
    category: 'tle-optimization',
    title: 'Truyền tham chiếu const & (Tránh copy ngầm)',
    complexity: 'Giảm từ O(N) xuống O(1) mỗi lần gọi hàm',
    summary:
      'Truyền vector, string, map theo giá trị trong hàm đệ quy hoặc comparator sẽ sao chép toàn bộ cấu trúc dữ liệu ở mỗi lần gọi.',
    keyPoints: [
      'Với kiểu lớn (`vector`, `string`, `set`, `map`, `struct`), luôn viết `const vector<int> &a` khi chỉ đọc, hoặc `vector<int> &a` khi cần sửa.',
      'Trong vòng lặp range-based for trên container chứa chuỗi hoặc vector con: viết `for (const auto &item : list)` thay vì `for (auto item : list)`.',
      'Các kiểu nguyên thủy nhỏ (`int`, `long long`, `double`, `char`) truyền theo giá trị là tối ưu nhất vì vừa thanh ghi CPU.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

// SAI: Copy toàn bộ vector mỗi lần gọi -> O(N) mỗi lần DFS/kiểm tra!
// long long sumArrayBad(vector<int> a) { ... }

// ĐÚNG: Truyền tham chiếu hằng -> O(1) chi phí gọi hàm
long long sumArrayFast(const vector<int> &a) {
    long long s = 0;
    for (int x : a) s += x;
    return s;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<string> names = {"Alice", "Bob", "Charlie"};
    for (const string &name : names) {
        cout << name << '\\n';
    }

    vector<int> data(100000, 1);
    cout << sumArrayFast(data) << '\\n';
    return 0;
}`,
    tags: ['reference', 'const-ref', 'memory', 'tle'],
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(names = 3 strings | data = 100000 phần tử giá trị 1)',
      trace: [
        'Vòng lặp const string &name tham chiếu trực tiếp tới từng chuỗi, 0 lần cấp phát bản sao.',
        'Gọi sumArrayFast(data): truyền địa chỉ tham chiếu hằng của vector 10^5 phần tử (chi phí O(1)).',
        'Cộng dồn 100000 phần tử bằng 1 -> trả về 100000.'
      ],
      output: 'Alice\nBob\nCharlie\n100000'
    }
  },
  {
    id: 'tle-complexity-estimation',
    category: 'tle-optimization',
    title: 'Ước lượng độ phức tạp (~10^8 phép tính / giây)',
    complexity: 'Quy tắc vàng trước khi code',
    summary:
      'Dựa vào giới hạn N của đề bài (Time Limit 1s ~ 10^8 phép tính đơn giản trong C++) để chọn đúng thuật toán ngay từ đầu.',
    keyPoints: [
      '`N <= 10 - 11`: Có thể chạy `O(N!)` (quay lui, `next_permutation`).',
      '`N <= 20 - 22`: Dùng `O(2^N)` hoặc `O(N * 2^N)` (Bitmask DP, Meet-in-the-middle cho `N <= 40`).',
      '`N <= 400 - 500`: Dùng `O(N^3)` (Floyd-Warshall, DP đoạn).',
      '`N <= 5000`: Dùng `O(N^2)` (DP 2 chiều, duyệt cặp). `N <= 10^5 - 2*10^5`: Phải đạt `O(N log N)` hoặc `O(N)`. `N <= 10^7`: `O(N)` hằng số nhỏ. `N >= 10^9`: `O(sqrt(N))`, `O(log N)` hoặc `O(1)`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

// Bảng tra nhanh ngưỡng N phổ biến cho Time Limit = 1.0 giây (~10^8 ops):
// +------------------+-----------------------+--------------------------------------+
// | Giới hạn N       | Độ phức tạp tối đa    | Thuật toán gợi ý                     |
// +------------------+-----------------------+--------------------------------------+
// | N <= 10          | O(N!)                 | Sinh hoán vị, Backtracking           |
// | N <= 20          | O(2^N), O(N * 2^N)    | Bitmask DP, Nhánh cận                |
// | N <= 40          | O(2^(N/2))            | Meet in the Middle                   |
// | N <= 400         | O(N^3)                | Floyd-Warshall, Nhân ma trận nhỏ     |
// | N <= 5000        | O(N^2)                | DP 2D, 2 vòng lặp lồng nhau          |
// | N <= 2 * 10^5    | O(N log N)            | Sort, Segment Tree, Fenwick, Dijkstra|
// | N <= 10^7        | O(N)                  | Two Pointers, Sàng nguyên tố, Kadane |
// | N <= 10^12       | O(sqrt(N))            | Kiểm tra nguyên tố, chia ước         |
// | N <= 10^18       | O(log N) / O(1)       | Binary Search, BinPow, Công thức toán|
// +------------------+-----------------------+--------------------------------------+

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    long long n;
    if (cin >> n) {
        // Ví dụ: Với N = 10^18, tính tổng 1..N bằng công thức O(1) thay vì vòng lặp O(N)
        // Tránh tràn số khi N <= 10^9 hoặc dùng __int128 nếu N tới 10^18
        __int128 ans = (__int128)n * (n + 1) / 2;
        cout << (long long)(ans % 1000000007LL) << '\\n';
    }
    return 0;
}`,
    tags: ['complexity', 'big-o', 'constraints', 'tle'],
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '1000000000000',
      trace: [
        'Đọc n = 10^12 (nếu dùng vòng lặp O(N) sẽ mất ~10000 giây -> chắc chắn TLE!).',
        'Áp dụng công thức Gauss O(1) kết hợp __int128 để không tràn khi nhân n * (n + 1) ~ 10^24.',
        'Chia dư cho MOD = 1000000007 rồi ép về long long để in kết quả.'
      ],
      output: '500000002'
    }
  }
];

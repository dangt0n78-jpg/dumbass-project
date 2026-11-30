export const commonFunctionsTopics = [
  {
    id: 'fn-sort',
    category: 'common-functions',
    title: 'std::sort & std::stable_sort',
    complexity: 'O(N log N)',
    summary:
      'Hàm sắp xếp tiêu chuẩn (Introsort) cực nhanh trong thư viện <algorithm>, hỗ trợ sắp xếp tăng, giảm hoặc theo điều kiện tùy biến.',
    keyPoints: [
      'Cú pháp mảng thường: `sort(a, a + n);` hoặc 1-indexed `sort(a + 1, a + n + 1);`. Với `vector`: `sort(v.begin(), v.end());`.',
      'Sắp xếp giảm dần không cần viết hàm riêng: dùng `sort(v.begin(), v.end(), greater<int>());` hoặc `greater<>()`.',
      '`stable_sort` giữ nguyên thứ tự tương đối ban đầu của các phần tử có giá trị khóa bằng nhau.',
      'Tránh truyền biến lớn theo giá trị trong lambda; luôn dùng `const auto &a, const auto &b`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<int> v = {5, 2, 9, 1, 5, 6};

    // Tăng dần
    sort(v.begin(), v.end());

    // Giảm dần bằng greater<>()
    sort(v.begin(), v.end(), greater<>());

    // Sắp xếp theo trị tuyệt đối tăng dần
    vector<int> nums = {-10, 3, -2, 7, -3};
    stable_sort(nums.begin(), nums.end(), [](int a, int b) {
        return abs(a) < abs(b);
    });

    for (int x : nums) cout << x << ' ';
    cout << '\\n';
    return 0;
}`,
    tags: ['sort', 'stable_sort', 'algorithm', 'greater'],
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(nums = {-10, 3, -2, 7, -3})',
      trace: [
        'sort(v) sắp xếp {5, 2, 9, 1, 5, 6} tăng dần, rồi greater<>() đảo thành giảm dần.',
        'stable_sort trên nums so sánh theo abs(a) < abs(b): |-2|=2, |3|=|-3|=3, |7|=7, |-10|=10.',
        'Vì dùng stable_sort, 3 đứng trước -3 vẫn được giữ nguyên thứ tự tương đối ban đầu.'
      ],
      output: '-2 3 -3 7 -10'
    }
  },
  {
    id: 'fn-binary-search-bounds',
    category: 'common-functions',
    title: 'lower_bound & upper_bound (Tìm kiếm nhị phân)',
    complexity: 'O(log N)',
    summary:
      'Tìm vị trí chèn/xuất hiện đầu tiên thỏa điều kiện >= x hoặc > x trên dãy ĐÃ SẮP XẾP TĂNG DẦN.',
    keyPoints: [
      '`lower_bound(first, last, x)` trả về iterator tới phần tử ĐẦU TIÊN `>= x`.',
      '`upper_bound(first, last, x)` trả về iterator tới phần tử ĐẦU TIÊN `> x`.',
      'Số lần xuất hiện của `x` trong dãy đã sort là `upper_bound(...) - lower_bound(...)`.',
      'Số phần tử nhỏ hơn hẳn `x` là `lower_bound(all(v), x) - v.begin()`. Số phần tử `<= x` là `upper_bound(all(v), x) - v.begin()`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<int> a = {10, 20, 20, 20, 35, 50};
    int x = 20;

    auto itLow = lower_bound(a.begin(), a.end(), x);
    auto itHigh = upper_bound(a.begin(), a.end(), x);

    int idxLow = itLow - a.begin();
    int idxHigh = itHigh - a.begin();

    cout << "Vi tri dau tien >= " << x << ": " << idxLow << '\\n';
    cout << "Vi tri dau tien >  " << x << ": " << idxHigh << '\\n';
    cout << "So lan xuat hien cua " << x << ": " << (idxHigh - idxLow) << '\\n';
    return 0;
}`,
    tags: ['lower_bound', 'upper_bound', 'binary-search', 'algorithm'],
    visual: {
      src: './assets/diagrams/binary-search-bounds.svg',
      alt: 'Phân biệt vị trí lower_bound và upper_bound trên mảng đã sắp xếp',
      caption: 'lower_bound trả về phần tử đầu tiên >= x, upper_bound trả về phần tử đầu tiên > x.'
    },
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(a = {10, 20, 20, 20, 35, 50}, x = 20)',
      trace: [
        'lower_bound tìm phần tử đầu tiên >= 20 -> trỏ vào a[1] (idxLow = 1).',
        'upper_bound tìm phần tử đầu tiên > 20 -> trỏ vào a[4] = 35 (idxHigh = 4).',
        'Số lần xuất hiện của 20 = idxHigh - idxLow = 4 - 1 = 3.'
      ],
      output: 'Vi tri dau tien >= 20: 1\nVi tri dau tien >  20: 4\nSo lan xuat hien cua 20: 3'
    }
  },
  {
    id: 'fn-gcd',
    category: 'common-functions',
    title: '__gcd, std::gcd & std::lcm',
    complexity: 'O(log(min(a, b)))',
    summary:
      'Tính ước chung lớn nhất và bội chung nhỏ nhất có sẵn trong C++ mà không cần tự cài lại hàm Euclid.',
    keyPoints: [
      '`std::gcd(a, b)` và `std::lcm(a, b)` có sẵn từ chuẩn C++17 trong `<numeric>` (an toàn kiểu, tự xử lý số âm bằng trị tuyệt đối).',
      'Hàm `__gcd(a, b)` của trình biên dịch GCC chạy được cả ở C++11/14, nhưng yêu cầu 2 đối số phải CÙNG KIỂU (ví dụ không trộn `int` với `long long`) và có thể trả về số âm nếu đầu vào âm.',
      'Lưu ý: Dùng `std::gcd(a, b)` khi thi ở môi trường chuẩn C++17+, tránh dùng `__gcd` nếu trình chấm dùng MSVC.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    ll a = 36, b = 48;

    // Chuẩn C++17 (<numeric>)
    cout << "std::gcd = " << std::gcd(a, b) << '\\n';
    cout << "std::lcm = " << std::lcm(a, b) << '\\n';

    // Hàm mở rộng của GCC (cần 2 tham số cùng kiểu)
    cout << "__gcd    = " << __gcd(a, b) << '\\n';
    return 0;
}`,
    tags: ['gcd', 'lcm', '__gcd', 'numeric'],
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(a = 36, b = 48)',
      trace: [
        'std::gcd(36, 48): Euclid rút gọn (36, 48) -> (48, 36) -> (36, 12) -> (12, 0) = 12.',
        'std::lcm(36, 48): (36 / 12) * 48 = 144 (an toàn không tràn trước khi chia).',
        '__gcd(36LL, 48LL): trả về 12 (lưu ý hai tham số cùng kiểu long long).'
      ],
      output: 'std::gcd = 12\nstd::lcm = 144\n__gcd    = 12'
    }
  },
  {
    id: 'fn-builtin-popcountll',
    category: 'common-functions',
    title: '__builtin_popcountll & Các hàm thao tác Bit (GCC Builtins)',
    complexity: 'O(1) (1-2 chu kỳ CPU)',
    summary:
      'Đếm số bit 1, đếm số bit 0 ở đầu/cuối cực nhanh bằng chỉ thị phần cứng CPU cho các bài toán Bitmask DP và xử lý nhị phân.',
    keyPoints: [
      'LUÔN dùng hậu tố `ll` (`__builtin_popcountll`) cho số 64-bit (`long long`); gọi nhầm `__builtin_popcount(mask)` sẽ cắt mất 32 bit cao!',
      '`__builtin_ctzll(x)`: đếm số bit 0 liên tiếp ở cuối (Count Trailing Zeros) -> vị trí bit 1 thấp nhất (yêu cầu `x != 0`).',
      '`__builtin_clzll(x)`: đếm số bit 0 liên tiếp ở đầu (Count Leading Zeros) -> tính `floor(log2(x)) = 63 - __builtin_clzll(x)` (yêu cầu `x != 0`).',
      'Từ C++20 có thêm `<bit>` chuẩn hóa: `std::popcount`, `std::countr_zero`, `std::bit_width`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ull = unsigned long long;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    ull x = 40; // nhị phân: 101000
    cout << "So bit 1: " << __builtin_popcountll(x) << '\\n';       // 2
    cout << "So bit 0 o cuoi: " << __builtin_ctzll(x) << '\\n';    // 3
    cout << "Bit 1 cao nhat: " << (63 - __builtin_clzll(x)) << '\\n'; // 5

    // Kiểm tra lũy thừa của 2: x > 0 && __builtin_popcountll(x) == 1
    cout << "Is power of 2: " << (x > 0 && (x & (x - 1)) == 0) << '\\n';
    return 0;
}`,
    tags: ['bitmask', 'popcount', 'builtin', 'bitwise'],
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(x = 40 = 101000₂)',
      trace: [
        '__builtin_popcountll(40): đếm hai bit 1 ở vị trí 3 và 5 -> trả về 2.',
        '__builtin_ctzll(40): đếm 3 số 0 ở cuối (...000) -> trả về 3.',
        '63 - __builtin_clzll(40): chỉ số bit 1 cao nhất = 5 (2^5 = 32 <= 40).',
        'Kiểm tra (40 & 39) == 0 -> false (0), vì 40 không phải lũy thừa của 2.'
      ],
      output: 'So bit 1: 2\nSo bit 0 o cuoi: 3\nBit 1 cao nhat: 5\nIs power of 2: 0'
    }
  },
  {
    id: 'fn-next-permutation',
    category: 'common-functions',
    title: 'next_permutation & prev_permutation',
    complexity: 'O(N) mỗi bước, O(N * N!) toàn bộ',
    summary:
      'Sinh tuần tự mọi hoán vị theo thứ tự từ điển tăng/giảm, đặc biệt tiện cho các bài toán vét cạn N <= 10.',
    keyPoints: [
      'BẮT BUỘC `sort(all(p))` tăng dần trước vòng lặp `do { ... } while (next_permutation(all(p)));` nếu muốn duyệt đủ toàn bộ `N!` hoán vị.',
      'Hàm tự động bỏ qua các hoán vị trùng nhau nếu dãy có phần tử giống nhau.',
      'Trả về `true` nếu sinh được hoán vị lớn hơn kế tiếp; trả về `false` (và quay lại dãy nhỏ nhất) khi đã ở hoán vị cuối cùng.',
      'Dùng `iota(p.begin(), p.end(), 0)` để khởi tạo nhanh dãy `0, 1, ..., n - 1`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int n = 3;
    vector<int> p(n);
    iota(p.begin(), p.end(), 1); // p = {1, 2, 3}

    // Luôn đảm bảo dãy đang tăng dần trước khi bắt đầu
    sort(p.begin(), p.end());
    do {
        for (int x : p) cout << x << ' ';
        cout << '\\n';
    } while (next_permutation(p.begin(), p.end()));

    return 0;
}`,
    tags: ['permutation', 'bruteforce', 'algorithm', 'iota'],
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(n = 3, p = {1, 2, 3})',
      trace: [
        'iota(p) điền {1, 2, 3}; sort giữ trạng thái nhỏ nhất từ điển.',
        'Lặp do-while: in {1, 2, 3} -> next_permutation sinh {1, 3, 2} -> {2, 1, 3} -> ... -> {3, 2, 1}.',
        'Tại {3, 2, 1}, next_permutation trả về false và đưa p quay về {1, 2, 3}, kết thúc vòng lặp (3! = 6 cấu hình).'
      ],
      output: '1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1'
    }
  },
  {
    id: 'fn-memset-fill',
    category: 'common-functions',
    title: 'memset & std::fill (Khởi tạo mảng nhanh)',
    complexity: 'O(N)',
    summary:
      'Đặt giá trị mặc định cho mảng tĩnh hoặc vector; hiểu rõ bản chất từng byte của memset để không gặp bug giá trị rác.',
    keyPoints: [
      '`memset(dp, val, sizeof(dp))` gán theo TỪNG BYTE, vì vậy CHỈ hoạt động đúng cho `0`, `-1`, `0x3f` (tạo ra `0x3f3f3f3f ~ 1.06e9` cho `int`, dùng làm `INF` an toàn không bị tràn khi cộng 2 lần) và `0xc0` (số âm lớn).',
      'TUYỆT ĐỐI KHÔNG viết `memset(a, 1, sizeof(a))` vì mỗi `int` sẽ thành `0x01010101 = 16843009` chứ không phải `1`!',
      'Muốn gán giá trị bất kỳ (như `1`, `1e18`, `true`), hãy dùng `fill(a, a + n, val)` hoặc `a.assign(n, val)` cho `vector`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int distArr[105];
long long dp[105][105];

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // memset an toàn với 0, -1, 0x3f
    memset(distArr, 0x3f, sizeof(distArr)); // ~ 1,061,109,567 (INF cho int)
    memset(dp, -1, sizeof(dp));             // mọi phần tử = -1

    // Với giá trị bất kỳ (ví dụ 1e18 hoặc 7), phải dùng fill / assign
    vector<long long> cost(10, 1e18);
    fill(cost.begin(), cost.end(), 42LL);

    cout << "distArr[0] = " << distArr[0] << ", dp[0][0] = " << dp[0][0] << '\\n';
    cout << "cost[0] = " << cost[0] << '\\n';
    return 0;
}`,
    tags: ['memset', 'fill', 'initialization', 'dp'],
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(khởi tạo distArr[105], dp[105][105], cost[10])',
      trace: [
        'memset(distArr, 0x3f, ...): gán mỗi byte = 0x3f -> mỗi int 4 byte thành 0x3f3f3f3f = 1061109567.',
        'memset(dp, -1, ...): gán mỗi byte = 0xff -> mỗi long long 8 byte thành -1.',
        'fill(cost.begin(), cost.end(), 42LL): gán chính xác từng phần tử bằng 42.'
      ],
      output: 'distArr[0] = 1061109567, dp[0][0] = -1\ncost[0] = 42'
    }
  },
  {
    id: 'fn-string-stringstream',
    category: 'common-functions',
    title: 'Xử lý string & stringstream',
    complexity: 'O(|S|)',
    summary:
      'Đọc cả dòng chứa dấu cách, tách từ/số tự động, cắt chuỗi con và chuyển đổi qua lại giữa chuỗi và số.',
    keyPoints: [
      'Khi chuyển từ `cin >> n;` sang `getline(cin, s);`, PHẢI gọi `cin.ignore();` (hoặc `getline(cin >> ws, s);`) để nuốt ký tự xuống dòng `\\n` còn sót lại.',
      '`stringstream ss(line);` giúp tách các token phân cách bởi khoảng trắng cực kỳ gọn bằng `while (ss >> token)`.',
      'Chú ý: Không viết `s = s + ch;` trong vòng lặp dài (có thể thành `O(N^2)` ở một số ngữ cảnh); hãy viết `s += ch;` hoặc `s.push_back(ch);` (`O(1)` amortized).',
      'Dùng `stoi`, `stoll`, `stod` để đổi `string` sang số và `to_string(x)` để đổi ngược lại.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    string line = "10 25 40 100";
    stringstream ss(line);
    long long x, sum = 0;
    while (ss >> x) {
        sum += x;
    }
    cout << "Sum = " << sum << '\\n';

    // Đọc dòng an toàn sau cin >> n:
    // int n; cin >> n;
    // string s; getline(cin >> ws, s);

    string text = "competitive_programming";
    size_t pos = text.find("program");
    if (pos != string::npos) {
        cout << "Substr: " << text.substr(pos, 7) << '\\n';
    }

    string numStr = to_string(sum);
    long long parsed = stoll(numStr);
    cout << "Parsed: " << parsed << '\\n';
    return 0;
}`,
    tags: ['string', 'stringstream', 'getline', 'parsing'],
    visual: {
      src: './assets/diagrams/string-memory.svg',
      alt: 'Minh họa bộ đệm stdin và tách từ bằng stringstream',
      caption: 'stringstream tự động tách token phân cách bởi khoảng trắng; lưu ý nuốt \\n trước khi gọi getline.'
    },
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(line = "10 25 40 100")',
      trace: [
        'stringstream ss(line) lần lượt trích xuất x = 10, 25, 40, 100 -> sum = 175.',
        'text.find("program") tìm thấy vị trí pos = 12 -> text.substr(12, 7) = "program".',
        'to_string(175) -> "175", stoll("175") -> 175LL.'
      ],
      output: 'Sum = 175\nSubstr: program\nParsed: 175'
    }
  }
];

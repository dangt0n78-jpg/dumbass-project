export const syntaxStlTopics = [
  {
    id: 'cp-template',
    category: 'syntax-stl',
    title: 'Template C++ thi đấu chuẩn (Competitive Template)',
    complexity: 'Chuẩn C++17 / C++20',
    summary:
      'Bộ khung khởi đầu gọn nhẹ giúp viết code nhanh, bật Fast I/O, định nghĩa kiểu số nguyên 64-bit và macro tiện ích thông dụng.',
    keyPoints: [
      '`#include <bits/stdc++.h>` nạp toàn bộ thư viện chuẩn (trình biên dịch GCC/G++ trên các hệ thống chấm bài như Codeforces, VNOJ, AtCoder).',
      'Ưu tiên `using ll = long long;` thay vì `#define int long long` trong các bài cần tối ưu bộ nhớ hoặc dùng bitset/mảng lớn.',
      'Dùng `ios_base::sync_with_stdio(false); cin.tie(nullptr);` ngay đầu `main()` và tách hàm `solve()` cho bài có nhiều test cases.',
      'Macro `all(x)` rút gọn việc truyền `(x).begin(), (x).end()` vào `sort`, `reverse`, `lower_bound`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

using ll = long long;
using ull = unsigned long long;
using ld = long double;
using pii = pair<int, int>;
using pll = pair<ll, ll>;

#define all(x) (x).begin(), (x).end()
#define rall(x) (x).rbegin(), (x).rend()
#define sz(x) (int)(x).size()

const ll INF = 4e18;
const ll MOD = 1e9 + 7;

void solve() {
    int n;
    if (!(cin >> n)) return;
    vector<ll> a(n);
    for (ll &x : a) cin >> x;
    sort(all(a));
    for (int i = 0; i < n; ++i) {
        cout << a[i] << (i + 1 == n ? '\\n' : ' ');
    }
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int t = 1;
    // cin >> t;
    while (t--) solve();
    return 0;
}`,
    tags: ['template', 'boilerplate', 'cpp17', 'fast-io']
  },
  {
    id: 'stl-vector',
    category: 'syntax-stl',
    title: 'Vector (std::vector) & Mảng động 2 chiều',
    complexity: 'Truy cập O(1), push_back O(1) amortized',
    summary:
      'Container thay thế hoàn toàn mảng tĩnh với khả năng tự mở rộng, hỗ trợ duyệt range-based for và các thao tác nén tọa độ cực nhanh.',
    keyPoints: [
      'Gọi `v.reserve(n)` trước khi `push_back` nhiều lần nếu biết trước kích thước tối đa để tránh cấp phát lại bộ nhớ nhiều lần.',
      'Mảng 2 chiều kích thước `n x m` khởi tạo bằng `vector<vector<int>> grid(n, vector<int>(m, 0));`.',
      'Kỹ thuật xóa phần tử trùng (Coordinate Compression): `sort(all(v)); v.erase(unique(all(v)), v.end());`.',
      'Cẩn thận hàm `v.size()` trả về kiểu `size_t` (không dấu): viết `v.size() - 1` khi `v` rỗng sẽ bị underflow thành số cực lớn!'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<int> v = {30, 10, 20, 10, 30, 40};

    // Nén tọa độ / loại bỏ phần tử trùng lặp
    vector<int> vals = v;
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());

    for (int x : v) {
        int id = lower_bound(vals.begin(), vals.end(), x) - vals.begin();
        cout << x << " -> compressed id " << id << '\\n';
    }

    // Khởi tạo ma trận 2D kích thước 3x4 toàn giá trị -1
    vector<vector<int>> dp(3, vector<int>(4, -1));
    dp[1][2] = 99;
    return 0;
}`,
    tags: ['vector', 'stl', 'unique', 'compression']
  },
  {
    id: 'stl-set-multiset',
    category: 'syntax-stl',
    title: 'Set & Multiset (Cây đỏ-đen tự cân bằng)',
    complexity: 'Insert / Erase / Find: O(log N)',
    summary:
      'Lưu tập hợp phần tử luôn được sắp xếp tự động, hỗ trợ tìm phần tử nhỏ nhất >= x hoặc xóa phần tử bất kỳ trong O(log N).',
    keyPoints: [
      '`set` chỉ lưu các giá trị phân biệt; `multiset` cho phép lưu nhiều bản sao giống nhau.',
      'LỖI KINH ĐIỂN: Gọi `ms.erase(x)` trên `multiset` sẽ XÓA SẠCH mọi bản sao của `x`! Muốn xóa đúng 1 bản sao phải viết `auto it = ms.find(x); if (it != ms.end()) ms.erase(it);`.',
      'Luôn dùng method riêng `s.lower_bound(x)` thay vì `std::lower_bound(s.begin(), s.end(), x)` vì hàm STL chung chạy mất `O(N)` trên iterator không ngẫu nhiên!',
      'Phần tử nhỏ nhất là `*s.begin()`, phần tử lớn nhất là `*s.rbegin()`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    multiset<int> ms = {10, 20, 20, 30, 50};

    // Xóa ĐÚNG 1 phần tử có giá trị 20
    auto it = ms.find(20);
    if (it != ms.end()) {
        ms.erase(it);
    }

    // Tìm phần tử đầu tiên >= 25
    auto lb = ms.lower_bound(25);
    if (lb != ms.end()) {
        cout << "First >= 25: " << *lb << '\\n';
    }

    // Phần tử nhỏ nhất và lớn nhất
    if (!ms.empty()) {
        cout << "Min = " << *ms.begin() << ", Max = " << *ms.rbegin() << '\\n';
    }
    return 0;
}`,
    tags: ['set', 'multiset', 'stl', 'rbtree']
  },
  {
    id: 'stl-map-unordered',
    category: 'syntax-stl',
    title: 'Map & Unordered_map (Bảng ánh xạ Key-Value)',
    complexity: 'map: O(log N) | unordered_map: O(1) trung bình',
    summary:
      'Ánh xạ khóa sang giá trị dùng cho đếm tần suất, lưu đồ thị thưa hoặc quy hoạch động trạng thái.',
    keyPoints: [
      'Cẩn thận khi kiểm tra tồn tại bằng `mp[key]`: nếu `key` chưa có, toán tử `[]` sẽ tự TẠO MỚI một entry với giá trị `0`, làm tăng kích thước và tốn bộ nhớ!',
      'Hãy dùng `mp.count(key)` hoặc `mp.find(key) != mp.end()` để kiểm tra tồn tại mà không chèn khóa rác.',
      '`map` sắp xếp khóa tăng dần và ổn định `O(log N)`; `unordered_map` nhanh hơn (`O(1)`) nhưng dễ bị TLE nếu gặp test anti-hash (cần Custom Hash).',
      'Duyệt gọn gàng trong C++17 bằng structured binding: `for (const auto &[k, v] : mp)`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<string> words = {"cpp", "stl", "cpp", "tle", "stl", "cpp"};
    map<string, int> freq;

    for (const string &w : words) {
        ++freq[w];
    }

    // Kiểm tra tồn tại an toàn bằng find() thay vì freq["abc"]
    if (auto it = freq.find("abc"); it == freq.end()) {
        cout << "'abc' khong co trong map\\n";
    }

    for (const auto &[word, cnt] : freq) {
        cout << word << ": " << cnt << '\\n';
    }
    return 0;
}`,
    tags: ['map', 'unordered_map', 'stl', 'frequency']
  },
  {
    id: 'stl-priority-queue',
    category: 'syntax-stl',
    title: 'Priority Queue (Max-Heap, Min-Heap & Custom Struct)',
    complexity: 'push / pop: O(log N), top: O(1)',
    summary:
      'Hàng đợi ưu tiên dùng cốt lõi trong thuật toán Dijkstra, Prim, Huffman và các bài toán tham lam lấy min/max động.',
    keyPoints: [
      'Mặc định `priority_queue<int> pq;` là Max-Heap (phần tử lớn nhất ở `pq.top()`).',
      'Để tạo Min-Heap (lấy nhỏ nhất, ví dụ Dijkstra), khai báo: `priority_queue<pii, vector<pii>, greater<pii>> pq;`.',
      'Với struct tùy chỉnh: nhớ rằng `priority_queue` đặt phần tử có độ ưu tiên CAO NHẤT lên đỉnh, nên comparator trả về `true` khi phần tử thứ nhất NHỎ HƠN (ưu tiên THẤP HƠN) phần tử thứ hai — ngược chiều với `std::sort`!',
      'Dùng `pq.emplace(...)` để dựng phần tử trực tiếp thay vì tạo biến tạm.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

struct Node {
    int u;
    ll dist;
};

// Comparator cho Min-Heap: dist nhỏ hơn được ưu tiên ở đỉnh
struct CompareNode {
    bool operator()(const Node &a, const Node &b) const {
        return a.dist > b.dist;
    }
};

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    // 1. Min-Heap chuẩn cho kiểu nguyên thủy / pair
    priority_queue<int, vector<int>, greater<int>> minHeap;
    minHeap.push(30);
    minHeap.push(10);
    minHeap.push(20);
    cout << "Min-Heap top: " << minHeap.top() << '\\n';

    // 2. Min-Heap cho struct tùy chỉnh
    priority_queue<Node, vector<Node>, CompareNode> pq;
    pq.push({1, 100});
    pq.push({2, 25});
    cout << "Best node: " << pq.top().u << " (dist=" << pq.top().dist << ")\\n";
    return 0;
}`,
    tags: ['priority_queue', 'heap', 'dijkstra', 'stl']
  },
  {
    id: 'stl-pair-tuple-sort',
    category: 'syntax-stl',
    title: 'Pair, Tuple & Custom Sort Comparator',
    complexity: 'Sort: O(N log N)',
    summary:
      'Gom nhóm nhiều thuộc tính thành một bản ghi và sắp xếp theo nhiều tiêu chí phức tạp bằng struct hoặc lambda.',
    keyPoints: [
      '`pair` và `tuple` mặc định tự so sánh từ điển (so sánh phần tử đầu tiên, nếu bằng thì xét tiếp phần tử sau).',
      'Trong C++17, dùng structured binding `auto [x, y, z] = tpl;` thay cho `get<0>(tpl)` để code cực kỳ sạch đẹp.',
      'QUY TẮC BẮT BUỘC (Strict Weak Ordering): Hàm so sánh `cmp(a, b)` PHẢI trả về `false` khi `a` và `b` bằng nhau (dùng `<` hoặc `>`, TUYỆT ĐỐI KHÔNG dùng `<=` hoặc `>=`, nếu không sẽ bị Runtime Error / Segfault khi `std::sort`!).'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

struct Job {
    int id;
    int deadline;
    long long profit;
};

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<Job> jobs = {{1, 4, 20}, {2, 2, 50}, {3, 4, 50}, {4, 1, 10}};

    // Sắp xếp profit giảm dần; nếu profit bằng nhau thì deadline tăng dần
    sort(jobs.begin(), jobs.end(), [](const Job &a, const Job &b) {
        if (a.profit != b.profit) return a.profit > b.profit;
        return a.deadline < b.deadline;
    });

    for (const auto &j : jobs) {
        cout << "Job #" << j.id << " profit=" << j.profit
             << " deadline=" << j.deadline << '\\n';
    }

    // Tuple + Structured Binding (C++17)
    tuple<int, string, double> student = {101, "An", 9.5};
    auto [code, name, gpa] = student;
    cout << code << ' ' << name << ' ' << gpa << '\\n';
    return 0;
}`,
    tags: ['pair', 'tuple', 'struct', 'comparator', 'sort']
  }
];

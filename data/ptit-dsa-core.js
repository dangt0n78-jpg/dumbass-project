export const ptitDsaCoreTopics = [
  {
    id: 'ptit-dsa-generation',
    category: 'ptit-dsa-core',
    title: 'Thuật toán Sinh kế tiếp (Nhị phân, Tổ hợp, Hoán vị)',
    complexity: 'O(N * số cấu hình)',
    summary:
      'Sinh tuần tự tất cả cấu hình nhị phân độ dài N, tổ hợp chập K của N và hoán vị N phần tử theo thứ tự từ điển.',
    keyPoints: [
      '**Xâu nhị phân kế tiếp:** Duyệt từ cuối `i = n - 1`, biến các bit `1` thành `0`; gặp bit `0` đầu tiên thì đổi thành `1` và dừng (nếu không còn bit `0` thì đã là cấu hình cuối).',
      '**Tổ hợp `C(N, K)` kế tiếp:** Duyệt từ cuối tìm phần tử `a[i] < N - K + i`; tăng `a[i]++` rồi gán `a[j] = a[j - 1] + 1` cho mọi `j > i`.',
      '**Hoán vị kế tiếp:** Tìm `i` lớn nhất sao cho `a[i] < a[i + 1]`, tìm `j > i` nhỏ nhất mà `a[j] > a[i]`, đổi chỗ `a[i], a[j]` rồi lật ngược đoạn `[i + 1..n]` (hoặc dùng `next_permutation`).'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

// Sinh tổ hợp tiếp theo của {1..n} chập k (1-indexed trong vector kích thước k)
bool nextComb(vector<int> &c, int n) {
    int k = (int)c.size();
    int i = k - 1;
    while (i >= 0 && c[i] == n - k + i + 1) --i;
    if (i < 0) return false;
    ++c[i];
    for (int j = i + 1; j < k; ++j) c[j] = c[j - 1] + 1;
    return true;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int n = 4, k = 2;
    vector<int> c(k);
    iota(c.begin(), c.end(), 1); // {1, 2}
    do {
        for (int x : c) cout << x << ' ';
        cout << '\\n';
    } while (nextComb(c, n));
    return 0;
}`,
    tags: ['ptit', 'dsa', 'generation', 'combinatorics']
  },
  {
    id: 'ptit-dsa-backtracking-bnb',
    category: 'ptit-dsa-core',
    title: 'Quay lui & Nhánh cận (N-Queens, Mê cung, TSP)',
    complexity: 'Hàm mũ có cắt tỉa (Branch & Bound)',
    summary:
      'Thử lần lượt mọi lựa chọn khả dĩ theo cây tìm kiếm đệ quy, hoàn trả trạng thái sau mỗi nhánh và cắt tỉa sớm khi cận dưới vượt kỷ lục.',
    keyPoints: [
      '**N-Queens:** Dùng 3 mảng đánh dấu `col[c]`, đường chéo chính `d1[r - c + n]`, đường chéo phụ `d2[r + c]` để kiểm tra hợp lệ trong `O(1)`.',
      '**Mê cung (Maze):** Thử 4 hướng `D, L, R, U` theo thứ tự từ điển, đánh dấu `vis[x][y] = true` trước khi đi tiếp và trả `vis[x][y] = false` khi quay lui.',
      '**Nhánh cận (TSP):** Lưu độ dài cạnh nhỏ nhất `cmin`. Nếu `curCost + (n - step + 1) * cmin >= bestCost`, cắt bỏ nhánh ngay lập tức để chạy nhanh gấp nhiều lần!'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int nQueens = 8, ways = 0;
bool colUsed[20], diag1[40], diag2[40];

void solveQueens(int r) {
    if (r == nQueens) {
        ++ways;
        return;
    }
    for (int c = 0; c < nQueens; ++c) {
        if (!colUsed[c] && !diag1[r - c + nQueens] && !diag2[r + c]) {
            colUsed[c] = diag1[r - c + nQueens] = diag2[r + c] = true;
            solveQueens(r + 1);
            colUsed[c] = diag1[r - c + nQueens] = diag2[r + c] = false;
        }
    }
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    solveQueens(0);
    cout << "8-Queens solutions = " << ways << '\\n'; // 92
    return 0;
}`,
    tags: ['ptit', 'dsa', 'backtracking', 'branch-and-bound', 'n-queens']
  },
  {
    id: 'ptit-dsa-greedy',
    category: 'ptit-dsa-core',
    title: 'Giải thuật Tham lam (Đổi tiền, Sắp xếp công việc, Nối dây)',
    complexity: 'O(N log N)',
    summary:
      'Chọn phương án tối ưu cục bộ ở mỗi bước để đạt tối ưu toàn cục: sắp xếp theo thời điểm kết thúc, theo lợi nhuận hoặc dùng Min-Heap.',
    keyPoints: [
      '**Đổi tiền chuẩn:** Với mệnh giá chuẩn `{1, 2, 5, 10, 20, 50, 100, 200, 500, 1000}`, luôn ưu tiên lấy tờ mệnh giá lớn nhất trước.',
      '**Sắp xếp lịch (Activity Selection):** Sort các công việc theo thời điểm KẾT THÚC `end` tăng dần rồi chọn tham lam công việc không chồng lấn.',
      '**Nối dây (Optimal Merge):** Đưa toàn bộ độ dài dây vào `priority_queue` Min-Heap; mỗi bước lấy 2 dây ngắn nhất `a, b`, cộng `a + b` vào chi phí và đẩy lại `a + b` vào heap.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

ll minRopeCost(const vector<ll> &ropes) {
    priority_queue<ll, vector<ll>, greater<ll>> pq(ropes.begin(), ropes.end());
    ll totalCost = 0;
    while (pq.size() > 1) {
        ll a = pq.top(); pq.pop();
        ll b = pq.top(); pq.pop();
        ll merged = a + b;
        totalCost += merged;
        pq.push(merged);
    }
    return totalCost;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    cout << "Min rope cost = " << minRopeCost({4, 3, 2, 6}) << '\\n'; // 29
    return 0;
}`,
    tags: ['ptit', 'dsa', 'greedy', 'priority_queue', 'activity-selection']
  },
  {
    id: 'ptit-dsa-dnc-matrix-fib',
    category: 'ptit-dsa-core',
    title: 'Chia để trị & Lũy thừa ma trận tính Fibonacci O(log N)',
    complexity: 'O(K^3 log N) (với K = 2 là O(log N))',
    summary:
      'Áp dụng chia để trị và nhân ma trận vuông 2x2 để tính số Fibonacci thứ N (N <= 10^18) hoặc truy hồi tuyến tính theo modulo.',
    keyPoints: [
      'Công thức ma trận: `[[1, 1], [1, 0]]^n` có phần tử `[0][1]` (hoặc `[1][0]`) chính bằng `F(n) % MOD`.',
      'Khởi tạo ma trận đơn vị `I` trong phép lũy thừa nhị phân ma trận, mỗi bước nhân 2 ma trận `2 x 2` và lấy dư theo `MOD = 10^9 + 7`.',
      'Bài toán Chia để trị điển hình khác trên PTIT: Tìm ký tự thứ `K` trong xâu Fibonacci `G(N) = G(N-2) + G(N-1)` dựa vào mảng độ dài `len[N]`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

const ll MOD = 1000000007LL;

struct Mat {
    ll m[2][2]{{0, 0}, {0, 0}};
};

Mat mul(const Mat &a, const Mat &b) {
    Mat c;
    for (int i = 0; i < 2; ++i) {
        for (int k = 0; k < 2; ++k) {
            if (a.m[i][k] == 0) continue;
            for (int j = 0; j < 2; ++j) {
                c.m[i][j] = (c.m[i][j] + a.m[i][k] * b.m[k][j]) % MOD;
            }
        }
    }
    return c;
}

ll fibMod(ll n) {
    if (n == 0) return 0;
    Mat res;
    res.m[0][0] = res.m[1][1] = 1;
    Mat base;
    base.m[0][0] = base.m[0][1] = base.m[1][0] = 1;

    while (n > 0) {
        if (n & 1LL) res = mul(res, base);
        base = mul(base, base);
        n >>= 1LL;
    }
    return res.m[0][1];
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    cout << "Fib(50) mod 1e9+7 = " << fibMod(50) << '\\n';
    return 0;
}`,
    tags: ['ptit', 'dsa', 'divide-and-conquer', 'matrix-exponentiation', 'fibonacci']
  },
  {
    id: 'ptit-dsa-dp',
    category: 'ptit-dsa-core',
    title: 'Quy hoạch động (Cái túi 0/1, LIS, LCS, Tổng tập con)',
    complexity: 'O(N * W) / O(N log N) LIS / O(|A|*|B|)',
    summary:
      'Bốn bài toán quy hoạch động trụ cột trong chương trình DSA PTIT giúp giải quyết phần lớn bài đếm và tối ưu trên mảng/xâu.',
    keyPoints: [
      '**Cái túi 0/1 (Knapsack):** Dùng mảng 1D `dp[w]`, duyệt sức chứa `w` NGƯỢC từ `W` về `wt[i]` để mỗi đồ vật chỉ được chọn tối đa 1 lần.',
      '**Tổng tập con (Subset Sum):** `dp[s] |= dp[s - a[i]]` cũng duyệt `s` NGƯỢC từ `S` về `a[i]` (hoặc dùng `bitset<40005>` dịch bit cực nhanh).',
      '**Dãy con tăng dài nhất (LIS):** `O(N^2)` với `dp[i]` hoặc `O(N log N)` bằng `lower_bound` trên mảng `tails`.',
      '**Xâu con chung dài nhất (LCS):** Nếu `A[i-1] == B[j-1]` thì `dp[i][j] = dp[i-1][j-1] + 1`, ngược lại `max(dp[i-1][j], dp[i][j-1])`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int knapsack01(int W, const vector<int> &wt, const vector<int> &val) {
    vector<int> dp(W + 1, 0);
    for (size_t i = 0; i < wt.size(); ++i) {
        for (int w = W; w >= wt[i]; --w) {
            dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);
        }
    }
    return dp[W];
}

int lisLength(const vector<int> &a) {
    vector<int> tails;
    for (int x : a) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return (int)tails.size();
}

int lcsLength(const string &a, const string &b) {
    int n = (int)a.size(), m = (int)b.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 1; i <= n; ++i) {
        for (int j = 1; j <= m; ++j) {
            if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
            else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    return dp[n][m];
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    cout << "Knapsack = " << knapsack01(7, {1, 3, 4, 5}, {1, 4, 5, 7}) << '\\n';
    cout << "LIS = " << lisLength({10, 9, 2, 5, 3, 7, 101, 18}) << '\\n';
    cout << "LCS = " << lcsLength("AGGTAB", "GXTXAYB") << '\\n';
    return 0;
}`,
    tags: ['ptit', 'dsa', 'dynamic-programming', 'knapsack', 'lis', 'lcs']
  },
  {
    id: 'ptit-dsa-stack-queue-deque',
    category: 'ptit-dsa-core',
    title: 'Ngăn xếp & Hàng đợi (Dấu ngoặc, Hậu tố, NGE, Sliding Window Deque)',
    complexity: 'O(N)',
    summary:
      'Ứng dụng Stack và Monotonic Deque giải quyết các bài toán tuyến tính O(N) kinh điển: kiểm tra ngoặc, tính biểu thức hậu tố, phần tử lớn hơn kế tiếp và min/max cửa sổ trượt.',
    keyPoints: [
      '**Kiểm tra dấu ngoặc đúng:** Gặp ngoặc mở đẩy vào `stack`; gặp ngoặc đóng kiểm tra `!st.empty()` và khớp cặp với `st.top()`.',
      '**Next Greater Element (NGE):** Duyệt từ phải sang trái (hoặc lưu chỉ số trong stack giảm dần), pop mọi phần tử `<= a[i]` trước khi lấy đáp án.',
      '**Sliding Window Max bằng Deque:** Lưu chỉ số trong `deque<int> dq` sao cho giá trị giảm dần; loại chỉ số hết hạn `dq.front() <= i - k` ở đầu và các phần tử nhỏ hơn `a[i]` ở cuối.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

vector<int> nextGreater(const vector<int> &a) {
    int n = (int)a.size();
    vector<int> res(n, -1);
    stack<int> st; // Lưu chỉ số các phần tử chưa tìm được NGE
    for (int i = 0; i < n; ++i) {
        while (!st.empty() && a[st.top()] < a[i]) {
            res[st.top()] = a[i];
            st.pop();
        }
        st.push(i);
    }
    return res;
}

vector<int> slidingWindowMax(const vector<int> &a, int k) {
    deque<int> dq;
    vector<int> res;
    for (int i = 0; i < (int)a.size(); ++i) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) res.push_back(a[dq.front()]);
    }
    return res;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<int> a = {4, 5, 2, 25, 7, 8};
    for (int x : nextGreater(a)) cout << x << ' ';
    cout << '\\n';
    for (int x : slidingWindowMax(a, 3)) cout << x << ' ';
    cout << '\\n';
    return 0;
}`,
    tags: ['ptit', 'dsa', 'stack', 'queue', 'deque', 'monotonic']
  },
  {
    id: 'ptit-dsa-graph-tree-bst',
    category: 'ptit-dsa-core',
    title: 'Đồ thị (DFS, BFS, Thành phần liên thông) & Cây nhị phân / BST',
    complexity: 'Đồ thị: O(V + E) | Cây: O(N)',
    summary:
      'Biểu diễn đồ thị bằng danh sách kề vector<vector<int>>, tìm đường đi ngắn nhất không trọng số bằng BFS và duyệt cây nhị phân / BST.',
    keyPoints: [
      '**DFS & BFS:** Luôn đánh dấu `vis[v] = true` NGAY KHI đẩy `v` vào `queue` trong BFS để tránh một đỉnh bị đẩy nhiều lần gây MLE/TLE.',
      '**Truy vết đường đi:** Lưu `parent[v] = u` khi duyệt; truy vết ngược từ đỉnh đích `t` về đỉnh nguồn `s` rồi `reverse`.',
      '**Đếm thành phần liên thông:** Duyệt mọi đỉnh `u = 1..V`; mỗi lần gặp `!vis[u]` thì tăng biến đếm và gọi `dfs(u)` hoặc `bfs(u)`.',
      '**Cây nhị phân & BST:** Ba phép duyệt chuẩn NLR (Preorder), LNR (Inorder — cho dãy TĂNG DẦN trên BST), LRN (Postorder).'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

void dfs(int u, const vector<vector<int>> &adj, vector<bool> &vis) {
    vis[u] = true;
    for (int v : adj[u]) {
        if (!vis[v]) dfs(v, adj, vis);
    }
}

vector<int> bfsPath(int s, int t, const vector<vector<int>> &adj) {
    int n = (int)adj.size();
    vector<bool> vis(n, false);
    vector<int> parent(n, -1);
    queue<int> q;

    vis[s] = true;
    q.push(s);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        if (u == t) break;
        for (int v : adj[u]) {
            if (!vis[v]) {
                vis[v] = true;
                parent[v] = u;
                q.push(v);
            }
        }
    }
    if (!vis[t]) return {};
    vector<int> path;
    for (int cur = t; cur != -1; cur = parent[cur]) path.push_back(cur);
    reverse(path.begin(), path.end());
    return path;
}

struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

TreeNode* insertBST(TreeNode *root, int x) {
    if (!root) return new TreeNode(x);
    if (x < root->val) root->left = insertBST(root->left, x);
    else if (x > root->val) root->right = insertBST(root->right, x);
    return root;
}

void inorderLNR(TreeNode *root) {
    if (!root) return;
    inorderLNR(root->left);
    cout << root->val << ' ';
    inorderLNR(root->right);
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<vector<int>> adj(6);
    adj[1] = {2, 3}; adj[2] = {1, 4}; adj[3] = {1, 5}; adj[4] = {2, 5}; adj[5] = {3, 4};
    for (int v : bfsPath(1, 5, adj)) cout << v << ' ';
    cout << '\\n';

    TreeNode *root = nullptr;
    for (int x : {5, 2, 8, 1, 3}) root = insertBST(root, x);
    inorderLNR(root);
    cout << '\\n';
    return 0;
}`,
    tags: ['ptit', 'dsa', 'graph', 'dfs', 'bfs', 'bst']
  }
];

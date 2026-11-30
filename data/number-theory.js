export const numberTheoryTopics = [
  {
    id: 'sieve-eratosthenes',
    category: 'number-theory',
    title: 'Sàng nguyên tố Eratosthenes (Sieve of Eratosthenes)',
    complexity: 'O(N log log N)',
    summary:
      'Thuật toán kinh điển tìm tất cả các số nguyên tố từ 1 đến N trong thời gian gần tuyến tính, phù hợp khi N lên tới 10^7.',
    keyPoints: [
      'Khởi tạo mảng `isPrime` kích thước `N + 1` với giá trị `true`; đánh dấu `0` và `1` là `false`.',
      'Chỉ cần duyệt `i` từ `2` đến `sqrt(N)` (`i * i <= N`); với mỗi số nguyên tố `i`, bắt đầu gạch bội số từ `i * i` thay vì `2 * i`.',
      'Dùng `1LL * i * i` hoặc kiểm tra `i * i <= n` cẩn thận để tránh tràn `int` khi `N >= 46341`.',
      'Biến thể lưu ước nguyên tố nhỏ nhất (`spf[x]`) giúp phân tích thừa số nguyên tố chỉ trong `O(log N)` cho mỗi truy vấn.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

vector<bool> sieve(int n) {
    vector<bool> isPrime(n + 1, true);
    if (n >= 0) isPrime[0] = false;
    if (n >= 1) isPrime[1] = false;

    for (long long i = 2; i * i <= n; ++i) {
        if (isPrime[i]) {
            for (long long j = i * i; j <= n; j += i) {
                isPrime[j] = false;
            }
        }
    }
    return isPrime;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int n = 50;
    vector<bool> isPrime = sieve(n);
    for (int i = 2; i <= n; ++i) {
        if (isPrime[i]) cout << i << ' ';
    }
    cout << '\\n';
    return 0;
}`,
    tags: ['sieve', 'prime', 'eratosthenes', 'number-theory']
  },
  {
    id: 'binary-exponentiation',
    category: 'number-theory',
    title: 'Lũy thừa nhị phân (Binary Exponentiation)',
    complexity: 'O(log b)',
    summary:
      'Tính (a^b) % mod nhanh bằng cách chia đôi số mũ theo biểu diễn nhị phân, tránh TLE và tràn số trung gian.',
    keyPoints: [
      'Dựa trên tính chất: `a^b = (a^2)^(b/2)` nếu `b` chẵn, và `a * a^(b-1)` nếu `b` lẻ.',
      'Luôn ép `a %= mod` ngay đầu hàm và dùng `long long` (`1LL`) khi nhân để tránh tràn số với `mod ~ 10^9 + 7`.',
      'Nếu `mod == 1`, kết quả luôn là `0` (cần xử lý riêng vì `1 % 1 == 0`).',
      'Kỹ thuật này mở rộng trực tiếp cho nhân ma trận (`Matrix Exponentiation`) để tính Fibonacci hoặc quy hoạch động tuyến tính bậc `k` với `N <= 10^18`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

ll binPow(ll a, ll b, ll mod) {
    if (mod == 1) return 0;
    ll res = 1;
    a %= mod;
    if (a < 0) a += mod;

    while (b > 0) {
        if (b & 1LL) res = (res * a) % mod;
        a = (a * a) % mod;
        b >>= 1LL;
    }
    return res;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    const ll MOD = 1e9 + 7;
    cout << binPow(2, 1000000000LL, MOD) << '\\n';
    return 0;
}`,
    tags: ['binpow', 'modulo', 'exponentiation', 'math']
  },
  {
    id: 'gcd-lcm-extended-euclid',
    category: 'number-theory',
    title: 'GCD / LCM & Thuật toán Euclid mở rộng',
    complexity: 'O(log(min(a, b)))',
    summary:
      'Tìm ước chung lớn nhất, bội chung nhỏ nhất không bị tràn số và giải phương trình Diophantine tuyến tính a*x + b*y = gcd(a, b).',
    keyPoints: [
      'Khi tính `LCM(a, b)`, luôn viết `(a / gcd(a, b)) * b` thay vì `(a * b) / gcd(a, b)` để tránh tràn `long long`.',
      'Euclid mở rộng trả về `g = gcd(a, b)` đồng thời tìm bộ nghiệm nguyên `(x, y)` thỏa mãn `a * x + b * y = g`.',
      'Phương trình `a * x + b * y = c` có nghiệm nguyên khi và chỉ khi `c` chia hết cho `gcd(a, b)`.',
      'Từ một nghiệm riêng `(x0, y0)`, họ nghiệm tổng quát có dạng `x = x0 + k * (b / g)` và `y = y0 - k * (a / g)`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

ll lcmSafe(ll a, ll b) {
    if (a == 0 || b == 0) return 0;
    return (a / std::gcd(a, b)) * b;
}

ll extGcd(ll a, ll b, ll &x, ll &y) {
    if (b == 0) {
        x = 1;
        y = 0;
        return a;
    }
    ll x1 = 0, y1 = 0;
    ll g = extGcd(b, a % b, x1, y1);
    x = y1;
    y = x1 - (a / b) * y1;
    return g;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    ll a = 30, b = 18, x = 0, y = 0;
    ll g = extGcd(a, b, x, y);
    cout << "gcd = " << g << ", lcm = " << lcmSafe(a, b) << '\\n';
    cout << a << "*(" << x << ") + " << b << "*(" << y << ") = " << g << '\\n';
    return 0;
}`,
    tags: ['gcd', 'lcm', 'extended-euclid', 'diophantine']
  },
  {
    id: 'modular-inverse',
    category: 'number-theory',
    title: 'Nghịch đảo Modulo (Modular Inverse)',
    complexity: 'O(log M)',
    summary:
      'Tìm số x sao cho (a * x) % M == 1, cho phép thực hiện phép chia dưới modulo trong các bài toán đếm và xác suất.',
    keyPoints: [
      'Nghịch đảo modulo của `a` theo modulo `M` chỉ tồn tại khi `gcd(a, M) == 1`.',
      'Cách 1 (Định lý nhỏ Fermat): Khi `M` là số nguyên tố và `a % M != 0`, nghịch đảo là `a^(M - 2) % M`.',
      'Cách 2 (Euclid mở rộng): Dùng được cho mọi `M` (kể cả hợp số) miễn `gcd(a, M) == 1`.',
      'Cần tính nghịch đảo cho toàn bộ mảng `1..N` cùng lúc? Dùng công thức quy hoạch động tuyến tính `inv[i] = M - (M / i) * inv[M % i] % M` chỉ mất `O(N)`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

ll binPow(ll a, ll b, ll mod) {
    ll res = 1;
    a %= mod;
    while (b > 0) {
        if (b & 1LL) res = res * a % mod;
        a = a * a % mod;
        b >>= 1LL;
    }
    return res;
}

// Dùng khi M là số nguyên tố
ll modInvFermat(ll a, ll primeMod) {
    return binPow(a, primeMod - 2, primeMod);
}

ll extGcd(ll a, ll b, ll &x, ll &y) {
    if (b == 0) { x = 1; y = 0; return a; }
    ll x1, y1;
    ll g = extGcd(b, a % b, x1, y1);
    x = y1;
    y = x1 - (a / b) * y1;
    return g;
}

// Dùng cho mọi M miễn gcd(a, M) == 1
ll modInvGeneral(ll a, ll mod) {
    ll x = 0, y = 0;
    ll g = extGcd((a % mod + mod) % mod, mod, x, y);
    if (g != 1) return -1; // Không tồn tại nghịch đảo
    return (x % mod + mod) % mod;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    const ll MOD = 1e9 + 7;
    cout << "Fermat inv(3): " << modInvFermat(3, MOD) << '\\n';
    cout << "General inv(3, 10): " << modInvGeneral(3, 10) << '\\n';
    return 0;
}`,
    tags: ['mod-inverse', 'fermat', 'extended-euclid', 'modulo']
  },
  {
    id: 'combinatorics-ncr',
    category: 'number-theory',
    title: 'Tổ hợp nCr mod p (Combinatorics)',
    complexity: 'Tiền xử lý O(N), Truy vấn O(1)',
    summary:
      'Tính nhanh tổ hợp chập r của n theo modulo nguyên tố p cho hàng trăm nghìn truy vấn nhờ mảng giai thừa và nghịch đảo giai thừa.',
    keyPoints: [
      'Tiền xử lý `fact[i] = i! % MOD` trong `O(N)` và `invFact[N] = (N!)^(-1) % MOD` chỉ bằng 1 lần gọi `binPow`.',
      'Tính ngược `invFact[i - 1] = invFact[i] * i % MOD` giúp giảm tổng độ phức tạp chuẩn bị từ `O(N log MOD)` xuống `O(N)`.',
      'Luôn kiểm tra biên `if (r < 0 || r > n) return 0;` trước khi truy cập mảng.',
      'Công thức: `nCr(n, r) = fact[n] * invFact[r] % MOD * invFact[n - r] % MOD`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

const int MAXN = 1000005;
const ll MOD = 1000000007LL;

ll fact[MAXN], invFact[MAXN];

ll binPow(ll a, ll b) {
    ll res = 1;
    a %= MOD;
    while (b > 0) {
        if (b & 1LL) res = res * a % MOD;
        a = a * a % MOD;
        b >>= 1LL;
    }
    return res;
}

void initComb(int n) {
    fact[0] = 1;
    for (int i = 1; i <= n; ++i) {
        fact[i] = fact[i - 1] * i % MOD;
    }
    invFact[n] = binPow(fact[n], MOD - 2);
    for (int i = n; i >= 1; --i) {
        invFact[i - 1] = invFact[i] * i % MOD;
    }
}

ll nCr(int n, int r) {
    if (r < 0 || r > n) return 0;
    return fact[n] * invFact[r] % MOD * invFact[n - r] % MOD;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    initComb(1000000);
    cout << "C(10, 3) = " << nCr(10, 3) << '\\n';
    return 0;
}`,
    tags: ['combinatorics', 'ncr', 'factorial', 'modulo']
  },
  {
    id: 'prime-factorization',
    category: 'number-theory',
    title: 'Phân tích thừa số nguyên tố (Prime Factorization)',
    complexity: 'O(sqrt(N)) / O(log N) với SPF',
    summary:
      'Hai kỹ thuật phân tích một số nguyên dương thành tích các lũy thừa nguyên tố: chia thử cho số đơn lẻ tới 10^12 và dùng SPF cho nhiều truy vấn.',
    keyPoints: [
      'Chia thử `O(sqrt(N))`: Duyệt `p` từ `2` tới `p * p <= n`; nếu sau vòng lặp `n > 1` thì phần còn lại chính là một thừa số nguyên tố.',
      'Kỹ thuật SPF (Smallest Prime Factor): Sàng trước ước nguyên tố nhỏ nhất `spf[x]` cho `x <= 10^6` hoặc `10^7`, sau đó chia liên tục `n /= spf[n]` trong `O(log N)`.',
      'Số lượng ước nguyên tố phân biệt của một số `<= 10^9` tối đa chỉ là `9`, và `<= 10^18` tối đa chỉ là `15`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

// Cách 1: Phân tích 1 số lớn (N <= 10^12), độ phức tạp O(sqrt(N))
vector<pair<ll, int>> factorizeSqrt(ll n) {
    vector<pair<ll, int>> factors;
    for (ll p = 2; p * p <= n; ++p) {
        if (n % p == 0) {
            int cnt = 0;
            while (n % p == 0) {
                n /= p;
                ++cnt;
            }
            factors.emplace_back(p, cnt);
        }
    }
    if (n > 1) factors.emplace_back(n, 1);
    return factors;
}

// Cách 2: Sàng SPF để phân tích nhiều truy vấn (N <= 10^6) trong O(log N)
vector<int> buildSPF(int maxN) {
    vector<int> spf(maxN + 1);
    iota(spf.begin(), spf.end(), 0);
    for (long long i = 2; i * i <= maxN; ++i) {
        if (spf[i] == i) {
            for (long long j = i * i; j <= maxN; j += i) {
                if (spf[j] == j) spf[j] = (int)i;
            }
        }
    }
    return spf;
}

vector<int> factorizeSPF(int n, const vector<int> &spf) {
    vector<int> primes;
    while (n > 1) {
        primes.push_back(spf[n]);
        n /= spf[n];
    }
    return primes;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    auto f = factorizeSqrt(360);
    for (auto [p, e] : f) {
        cout << p << '^' << e << ' ';
    }
    cout << '\\n';
    return 0;
}`,
    tags: ['factorization', 'spf', 'prime', 'number-theory']
  }
];

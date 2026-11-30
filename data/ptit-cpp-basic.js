export const ptitCppBasicTopics = [
  {
    id: 'ptit-basic-types-overflow',
    category: 'ptit-cpp-basic',
    title: 'Kiểu dữ liệu & Chống tràn số (1LL)',
    complexity: 'O(1)',
    summary:
      'Nắm vững giới hạn các kiểu số nguyên, số thực trong C++ và kỹ thuật ép kiểu 1LL khi nhân hoặc cộng vượt ngưỡng 2 * 10^9.',
    keyPoints: [
      '`int` (32-bit) chỉ lưu tối đa khoảng `2.14 * 10^9`; `long long` (64-bit) lưu tới `9.22 * 10^18`.',
      'LỖI TRÀN NGẦM KINH ĐIỂN: `long long s = a * b;` với `a, b` là `int` vẫn tính `a * b` theo `int` rồi mới gán sang `long long`! Phải viết `1LL * a * b` hoặc `(long long)a * b`.',
      'Với bài tính công thức `n * (n + 1) / 2` cho `n <= 10^9`, bắt buộc ép `1LL * n * (n + 1) / 2`.',
      'In số thực cố định chữ số thập phân chuẩn PTIT dùng `<iomanip>`: `cout << fixed << setprecision(2) << ans;`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int a = 1000000, b = 1000000;
    // Sai: a * b tràn int trước khi gán
    // Đúng: nhân với 1LL để nâng toàn bộ biểu thức lên long long
    long long prod = 1LL * a * b;

    int n = 100000;
    long long sum = 1LL * n * (n + 1) / 2;

    double avg = 8.4567;
    cout << "prod = " << prod << ", sum = " << sum << '\\n';
    cout << fixed << setprecision(2) << avg << '\\n';
    return 0;
}`,
    tags: ['ptit', 'cpp-basic', 'overflow', '1LL', 'iomanip']
  },
  {
    id: 'ptit-basic-loops-multitest',
    category: 'ptit-cpp-basic',
    title: 'Vòng lặp & Xử lý đa bộ test (while(t--))',
    complexity: 'O(T * N)',
    summary:
      'Mẫu chuẩn đọc số lượng bộ test T ở dòng đầu tiên và reset toàn bộ biến đếm/mảng cục bộ trước mỗi bộ test trên hệ thống PTIT.',
    keyPoints: [
      'Đọc `int t; cin >> t; while (t--) { ... }` là mẫu phổ biến nhất trên CodePTIT.',
      'Cẩn thận quên reset biến tổng, mảng đánh dấu hoặc `vector` toàn cục giữa các test! Tốt nhất là khai báo biến/vector cục bộ bên trong `solve()`.',
      'Với bài không cho trước `T` (đọc tới hết file EOF), dùng `while (cin >> n) { ... }`.',
      'Với vòng lặp lồng nhau `for`, tránh dùng chung tên biến chỉ số `i` hoặc kiểm tra điều kiện dừng rõ ràng.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

void solve() {
    int n;
    cin >> n;
    long long sumEven = 0;
    for (int i = 0; i < n; ++i) {
        long long x;
        cin >> x;
        if (x % 2 == 0) sumEven += x;
    }
    cout << sumEven << '\\n';
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int t = 1;
    if (cin >> t) {
        while (t--) {
            solve();
        }
    }
    return 0;
}`,
    tags: ['ptit', 'cpp-basic', 'loops', 'multitest']
  },
  {
    id: 'ptit-basic-functions-ref',
    category: 'ptit-cpp-basic',
    title: 'Hàm & Truyền tham chiếu (Pass by Reference)',
    complexity: 'O(1) chi phí gọi hàm',
    summary:
      'Phân biệt truyền tham trị và truyền tham chiếu (&) để thay đổi giá trị biến gốc hoặc tránh copy dữ liệu lớn.',
    keyPoints: [
      'Truyền tham trị `void f(int x)` tạo bản sao cục bộ; mọi thay đổi bên trong không ảnh hưởng biến ngoài.',
      'Truyền tham chiếu `void swapVal(int &a, int &b)` thao tác trực tiếp trên địa chỉ ô nhớ của biến gốc.',
      'Truyền `const T &x` cho `string` / `vector` giúp vừa không copy tốn thời gian, vừa bảo vệ dữ liệu khỏi bị sửa nhầm.',
      'Nên tách các tác vụ lặp lại (kiểm tra nguyên tố, thuận nghịch, ước chung) thành hàm riêng giúp code sạch và dễ debug.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

void swapInt(int &a, int &b) {
    int tmp = a;
    a = b;
    b = tmp;
}

bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; ++i) {
        if (n % i == 0) return false;
    }
    return true;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int x = 13, y = 29;
    swapInt(x, y);
    cout << x << ' ' << y << '\\n';
    cout << (isPrime(x) ? "YES" : "NO") << '\\n';
    return 0;
}`,
    tags: ['ptit', 'cpp-basic', 'function', 'reference']
  },
  {
    id: 'ptit-basic-recursion',
    category: 'ptit-cpp-basic',
    title: 'Đệ quy cơ bản (Basic Recursion)',
    complexity: 'Tùy bài toán (ví dụ O(log N) / O(N))',
    summary:
      'Xây dựng hàm tự gọi lại chính nó gồm 2 phần bắt buộc: điểm dừng (base case) và bước truy hồi thu nhỏ kích thước bài toán.',
    keyPoints: [
      'Mọi hàm đệ quy PHẢI có điều kiện dừng (`base case`) rõ ràng để tránh tràn ngăn xếp (`Stack Overflow`).',
      'Đệ quy phù hợp với các bài có cấu trúc phân rã tự nhiên: Euclid tìm `gcd(a, b)`, tháp Hà Nội, chuyển cơ số, tính tổng chữ số.',
      'Tránh đệ quy cây nhị phân thuần không nhớ (như `fib(n) = fib(n-1) + fib(n-2)`) vì độ phức tạp tăng thành `O(2^N)`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

long long gcdRec(long long a, long long b) {
    if (b == 0) return a;
    return gcdRec(b, a % b);
}

void toBinary(unsigned long long n) {
    if (n > 1) toBinary(n / 2);
    cout << (n % 2);
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    cout << "gcd(48, 18) = " << gcdRec(48, 18) << '\\n';
    cout << "13 in binary: ";
    toBinary(13);
    cout << '\\n';
    return 0;
}`,
    tags: ['ptit', 'cpp-basic', 'recursion', 'gcd']
  }
];

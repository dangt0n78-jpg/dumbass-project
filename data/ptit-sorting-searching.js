export const ptitSortingSearchingTopics = [
  {
    id: 'ptit-algo-basic-sorts',
    category: 'ptit-sorting-searching',
    title: 'Các thuật toán sắp xếp cơ bản (Interchange, Selection, Bubble, Insertion)',
    complexity: 'O(N^2)',
    summary:
      'Bốn thuật toán sắp xếp nền tảng hay ra đề mô phỏng từng bước (step-by-step) trong môn Cấu trúc dữ liệu & Giải thuật PTIT.',
    keyPoints: [
      '**Interchange Sort (Đổi chỗ trực tiếp):** Với mỗi `i`, duyệt `j = i + 1 .. n - 1`, nếu `a[i] > a[j]` thì `swap(a[i], a[j])`.',
      '**Selection Sort (Chọn):** Mỗi bước tìm vị trí phần tử nhỏ nhất `minIdx` trong đoạn `[i..n-1]` rồi `swap(a[i], a[minIdx])` tối đa 1 lần mỗi lượt.',
      '**Bubble Sort (Nổi bọt):** Đẩy phần tử lớn nhất về cuối bằng các cặp kề `a[j] > a[j + 1]`; dùng cờ `swapped` để dừng sớm nếu mảng đã sắp xếp.',
      '**Insertion Sort (Chèn):** Chèn `a[i]` vào đúng vị trí trong đoạn `[0..i-1]` đã có thứ tự — rất nhanh (`O(N)`) khi mảng gần như đã sắp xếp.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

void interchangeSort(vector<int> a) {
    int n = (int)a.size();
    for (int i = 0; i < n - 1; ++i) {
        for (int j = i + 1; j < n; ++j) {
            if (a[i] > a[j]) swap(a[i], a[j]);
        }
    }
}

void selectionSort(vector<int> a) {
    int n = (int)a.size();
    for (int i = 0; i < n - 1; ++i) {
        int minIdx = i;
        for (int j = i + 1; j < n; ++j) {
            if (a[j] < a[minIdx]) minIdx = j;
        }
        swap(a[i], a[minIdx]);
    }
}

void bubbleSort(vector<int> a) {
    int n = (int)a.size();
    for (int i = 0; i < n - 1; ++i) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; ++j) {
            if (a[j] > a[j + 1]) {
                swap(a[j], a[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

void insertionSort(vector<int> &a) {
    int n = (int)a.size();
    for (int i = 1; i < n; ++i) {
        int key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            --j;
        }
        a[j + 1] = key;
    }
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<int> a = {5, 1, 4, 2, 8};
    interchangeSort(a);
    selectionSort(a);
    bubbleSort(a);
    insertionSort(a);
    for (int x : a) cout << x << ' ';
    cout << '\\n';
    return 0;
}`,
    tags: ['ptit', 'sorting', 'selection-sort', 'bubble-sort', 'insertion-sort'],
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(a = {5, 1, 4, 2, 8})',
      trace: [
        'i = 1 (key = 1): dịch 5 sang phải, chèn 1 -> {1, 5, 4, 2, 8}.',
        'i = 2 (key = 4): dịch 5 sang phải, chèn 4 -> {1, 4, 5, 2, 8}.',
        'i = 3 (key = 2): dịch 5, 4 sang phải, chèn 2 -> {1, 2, 4, 5, 8}.',
        'i = 4 (key = 8): 8 >= 5 -> giữ nguyên -> {1, 2, 4, 5, 8}.'
      ],
      output: '1 2 4 5 8'
    }
  },
  {
    id: 'ptit-algo-merge-quick-sort',
    category: 'ptit-sorting-searching',
    title: 'Merge Sort & Quick Sort (Chia để trị O(N log N))',
    complexity: 'Merge: O(N log N) | Quick: TB O(N log N), Xấu nhất O(N^2)',
    summary:
      'Hai thuật toán sắp xếp hiệu năng cao theo tư tưởng chia để trị; Merge Sort còn dùng để đếm số cặp nghịch thế trong O(N log N).',
    keyPoints: [
      '**Merge Sort:** Luôn đảm bảo `O(N log N)` ở mọi trường hợp và giữ tính ổn định (`stable`), cần thêm mảng phụ `O(N)`. Trong bước trộn, nếu `L[i] > R[j]`, cộng `mid - i + 1` vào số cặp nghịch thế!',
      '**Quick Sort:** Chọn phần tử chốt `pivot` (nên chọn phần tử giữa hoặc ngẫu nhiên để tránh rơi vào `O(N^2)` với dãy đã sort), phân hoạch Lomuto hoặc Hoare.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

long long mergeAndCount(vector<int> &a, int l, int m, int r) {
    vector<int> left(a.begin() + l, a.begin() + m + 1);
    vector<int> right(a.begin() + m + 1, a.begin() + r + 1);
    size_t i = 0, j = 0;
    int k = l;
    long long inv = 0;
    while (i < left.size() && j < right.size()) {
        if (left[i] <= right[j]) {
            a[k++] = left[i++];
        } else {
            a[k++] = right[j++];
            inv += (long long)(left.size() - i); // Số cặp nghịch thế
        }
    }
    while (i < left.size()) a[k++] = left[i++];
    while (j < right.size()) a[k++] = right[j++];
    return inv;
}

long long mergeSort(vector<int> &a, int l, int r) {
    if (l >= r) return 0;
    int m = l + (r - l) / 2;
    long long inv = mergeSort(a, l, m) + mergeSort(a, m + 1, r);
    return inv + mergeAndCount(a, l, m, r);
}

void quickSort(vector<int> &a, int l, int r) {
    int i = l, j = r;
    int pivot = a[l + (r - l) / 2];
    while (i <= j) {
        while (a[i] < pivot) ++i;
        while (a[j] > pivot) --j;
        if (i <= j) {
            swap(a[i], a[j]);
            ++i;
            --j;
        }
    }
    if (l < j) quickSort(a, l, j);
    if (i < r) quickSort(a, i, r);
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<int> a = {8, 4, 2, 1};
    cout << "Inversions: " << mergeSort(a, 0, (int)a.size() - 1) << '\\n';
    vector<int> b = {10, 7, 8, 9, 1, 5};
    quickSort(b, 0, (int)b.size() - 1);
    for (int x : b) cout << x << ' ';
    cout << '\\n';
    return 0;
}`,
    tags: ['ptit', 'merge-sort', 'quick-sort', 'inversions'],
    visual: {
      src: './assets/diagrams/sorting-algorithms.svg',
      alt: 'Sơ đồ Merge Sort đếm nghịch thế và phân hoạch Quick Sort',
      caption: 'Merge Sort trộn hai nửa đã sắp xếp (đếm số cặp nghịch thế trong O(N log N)); Quick Sort phân hoạch quanh pivot.'
    },
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(a = {8, 4, 2, 1} | b = {10, 7, 8, 9, 1, 5})',
      trace: [
        'mergeSort({8, 4, 2, 1}): nửa trái {4, 8} (inv=1), nửa phải {1, 2} (inv=1).',
        'Trộn {4, 8} và {1, 2}: cả 4 và 8 đều lớn hơn 1 và 2 -> cộng thêm 4 nghịch thế -> tổng = 6.',
        'quickSort({10, 7, 8, 9, 1, 5}): phân hoạch đệ quy quanh pivot giữa cho ra dãy tăng dần.'
      ],
      output: 'Inversions: 6\n1 5 7 8 9 10'
    }
  },
  {
    id: 'ptit-algo-binary-search-bounds',
    category: 'ptit-sorting-searching',
    title: 'Tìm kiếm nhị phân (Binary Search, lower_bound, upper_bound)',
    complexity: 'O(log N)',
    summary:
      'Tìm phần tử hoặc vị trí biên đầu tiên/cuối cùng thỏa điều kiện trên dãy đã sắp xếp bằng cài đặt thủ công và hàm STL.',
    keyPoints: [
      'Luôn tính `mid = l + (r - l) / 2;` thay vì `(l + r) / 2` để tránh tràn số khi `l, r` lớn.',
      'Tìm vị trí ĐẦU TIÊN `== x`: khi `a[mid] == x`, lưu `ans = mid` và tiếp tục thu hẹp `r = mid - 1`.',
      'Tìm vị trí CUỐI CÙNG `== x`: khi `a[mid] == x`, lưu `ans = mid` và thu hẹp `l = mid + 1`.',
      'Dùng `lower_bound(all(a), x)` tìm vị trí đầu tiên `>= x` và `upper_bound(all(a), x)` tìm vị trí đầu tiên `> x`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int firstPos(const vector<int> &a, int x) {
    int l = 0, r = (int)a.size() - 1, ans = -1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (a[mid] == x) {
            ans = mid;
            r = mid - 1;
        } else if (a[mid] < x) {
            l = mid + 1;
        } else {
            r = mid - 1;
        }
    }
    return ans;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<int> a = {1, 3, 5, 5, 5, 8, 12};
    cout << "firstPos(5) = " << firstPos(a, 5) << '\\n';
    int lb = (int)(lower_bound(a.begin(), a.end(), 5) - a.begin());
    int ub = (int)(upper_bound(a.begin(), a.end(), 5) - a.begin());
    cout << "lower_bound = " << lb << ", upper_bound = " << ub << '\\n';
    return 0;
}`,
    tags: ['ptit', 'binary-search', 'lower_bound', 'upper_bound'],
    visual: {
      src: './assets/diagrams/binary-search-bounds.svg',
      alt: 'Vị trí lower_bound và upper_bound của x = 5 trên mảng {1, 3, 5, 5, 5, 8, 12}',
      caption: 'Minh họa firstPos / lower_bound tại chỉ số 2 và upper_bound tại chỉ số 5.'
    },
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(a = {1, 3, 5, 5, 5, 8, 12}, target = 5)',
      trace: [
        'firstPos: mid = 3 (a[3] = 5) -> lưu ans = 3, thu hẹp r = 2.',
        'mid = 1 (a[1] = 3 < 5) -> l = 2; mid = 2 (a[2] = 5) -> lưu ans = 2, r = 1 -> dừng.',
        'lower_bound trả về vị trí 2 (>= 5), upper_bound trả về vị trí 5 (> 5, giá trị 8).'
      ],
      output: 'firstPos(5) = 2\nlower_bound = 2, upper_bound = 5'
    }
  },
  {
    id: 'ptit-algo-bs-on-answer',
    category: 'ptit-sorting-searching',
    title: 'Chặt nhị phân trên đáp án (Binary Search on Answer)',
    complexity: 'O(log(Range) * T(check))',
    summary:
      'Kỹ thuật giải các bài tối ưu "tìm giá trị nhỏ nhất thỏa mãn..." hoặc "lớn nhất sao cho..." khi hàm kiểm tra check(x) có tính đơn điệu.',
    keyPoints: [
      'Nhận diện tính đơn điệu: Nếu đáp án `x` thỏa mãn thì mọi giá trị `> x` (hoặc `< x`) cũng đều thỏa mãn.',
      'Ví dụ kinh điển: Cắt gỗ (EKO), Đặt bò vào chuồng (AGGRCOW), Chia mảng thành `K` đoạn sao cho tổng đoạn lớn nhất là nhỏ nhất.',
      'Xác định chính xác khoảng `[lo, hi]` an toàn (ví dụ `[maxElement, sumAll]` hoặc `[0, 1e18]`) và lưu `ans = mid` mỗi khi `check(mid) == true`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

// Ví dụ: Chặt K đoạn liên tiếp sao cho tổng lớn nhất mỗi đoạn <= limit
bool canSplit(const vector<ll> &a, int k, ll limit) {
    int segments = 1;
    ll curSum = 0;
    for (ll x : a) {
        if (x > limit) return false;
        if (curSum + x > limit) {
            ++segments;
            curSum = x;
        } else {
            curSum += x;
        }
    }
    return segments <= k;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<ll> a = {7, 2, 5, 10, 8};
    int k = 2;
    ll lo = *max_element(a.begin(), a.end());
    ll hi = accumulate(a.begin(), a.end(), 0LL);
    ll ans = hi;

    while (lo <= hi) {
        ll mid = lo + (hi - lo) / 2;
        if (canSplit(a, k, mid)) {
            ans = mid;
            hi = mid - 1; // Thử tìm ngưỡng nhỏ hơn nữa
        } else {
            lo = mid + 1;
        }
    }
    cout << "Min max-segment sum = " << ans << '\\n'; // 18
    return 0;
}`,
    tags: ['ptit', 'binary-search-on-answer', 'monotonic', 'optimization'],
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(a = {7, 2, 5, 10, 8}, k = 2 đoạn)',
      trace: [
        'Khoảng tìm kiếm ban đầu: lo = max(a) = 10, hi = sum(a) = 32.',
        'mid = 21: chia được {7,2,5} (14) và {10,8} (18) -> 2 đoạn <= k -> ans = 21, hi = 20.',
        'mid = 15: cần 3 đoạn ({7,2,5}, {10}, {8}) > 2 -> thất bại -> lo = 16.',
        'Tiếp tục thu hẹp -> hội tụ tại ngưỡng nhỏ nhất khả thi ans = 18 ({7,2,5,10}? không: {7,2,5}=14, {10,8}=18).'
      ],
      output: 'Min max-segment sum = 18'
    }
  }
];

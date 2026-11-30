export const ptitStructsTopics = [
  {
    id: 'ptit-struct-fraction-student',
    category: 'ptit-structs',
    title: 'Khai báo Struct (Phân số, Sinh viên, Thí sinh) & Chuẩn hóa',
    complexity: 'O(|S| + log(max))',
    summary:
      'Gom nhóm dữ liệu đa trường thành kiểu bản ghi struct kèm hàm rút gọn phân số, chuẩn hóa ngày sinh dd/mm/yyyy và định dạng mã tự động.',
    keyPoints: [
      'Bài toán Phân số: luôn rút gọn bằng `std::gcd(abs(tu), abs(mau))` và đưa dấu âm lên tử số (`if (mau < 0) { tu = -tu; mau = -mau; }`).',
      'Chuẩn hóa ngày sinh `d/m/yyyy` thành `dd/mm/yyyy`: kiểm tra vị trí dấu `/` (`if (dob[1] == \'/\') dob = "0" + dob; if (dob[4] == \'/\') dob.insert(3, "0");`).',
      'Định dạng mã sinh viên/nhân viên dạng `SV001`, `NV0001`: dùng `ostringstream` với `setw(3) << setfill(\'0\') << idx`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

struct PhanSo {
    ll tu, mau;
    void rutGon() {
        ll g = std::gcd(abs(tu), abs(mau));
        tu /= g;
        mau /= g;
        if (mau < 0) {
            tu = -tu;
            mau = -mau;
        }
    }
};

string normalizeDate(string dob) {
    if (dob.size() > 1 && dob[1] == '/') dob = "0" + dob;
    if (dob.size() > 4 && dob[4] == '/') dob.insert(3, "0");
    return dob;
}

string formatId(const string &prefix, int idx, int width) {
    ostringstream oss;
    oss << prefix << setw(width) << setfill('0') << idx;
    return oss.str();
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    PhanSo p{12, -18};
    p.rutGon();
    cout << p.tu << '/' << p.mau << '\\n';           // -2/3
    cout << normalizeDate("5/9/2004") << '\\n';      // 05/09/2004
    cout << formatId("SV", 7, 3) << '\\n';           // SV007
    return 0;
}`,
    tags: ['ptit', 'struct', 'fraction', 'student', 'format'],
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(PhanSo{12, -18}, dob = "5/9/2004", id = ("SV", 7, 3))',
      trace: [
        'PhanSo::rutGon(): gcd(12, 18) = 6 -> tu = 2, mau = -3; chuyển dấu âm lên tử -> -2/3.',
        'normalizeDate("5/9/2004"): chèn "0" ở vị trí 0 và vị trí 3 -> "05/09/2004".',
        'formatId("SV", 7, 3): setw(3) + setfill(\'0\') tạo chuỗi "SV007".'
      ],
      output: '-2/3\n05/09/2004\nSV007'
    }
  },
  {
    id: 'ptit-struct-array-sort-operator',
    category: 'ptit-structs',
    title: 'Mảng cấu trúc & Sắp xếp đa tiêu chí (operator<)',
    complexity: 'O(N log N)',
    summary:
      'Quản lý danh sách sinh viên/nhân viên/mặt hàng và sắp xếp theo nhiều khóa ưu tiên bằng cách nạp chồng operator< hoặc comparator.',
    keyPoints: [
      'Nạp chồng `bool operator<(const SinhVien &other) const` ngay trong `struct` giúp gọi thẳng `sort(ds.begin(), ds.end());`.',
      'Khi có tiêu chí phụ "giữ nguyên thứ tự ban đầu nếu bằng nhau", hãy lưu thêm trường `int thuTu` khi nhập và so sánh `thuTu < other.thuTu` ở nhánh cuối (hoặc dùng `stable_sort`).',
      'Luôn đảm bảo strict weak ordering (`<` / `>`, không dùng `<=` / `>=`).'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

struct SinhVien {
    string ma, ten, lop;
    double gpa;
    int idx;

    bool operator<(const SinhVien &o) const {
        if (gpa != o.gpa) return gpa > o.gpa; // GPA giảm dần
        if (ten != o.ten) return ten < o.ten; // Tên tăng dần từ điển
        return idx < o.idx;                   // Giữ thứ tự nhập
    }
};

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<SinhVien> ds = {
        {"SV001", "An", "D23CQCN01", 3.65, 1},
        {"SV002", "Binh", "D23CQCN02", 3.80, 2},
        {"SV003", "Cuong", "D23CQCN01", 3.65, 3}
    };

    sort(ds.begin(), ds.end());
    for (const auto &sv : ds) {
        cout << sv.ma << ' ' << sv.ten << ' '
             << fixed << setprecision(2) << sv.gpa << '\\n';
    }
    return 0;
}`,
    tags: ['ptit', 'struct', 'sort', 'operator-overloading'],
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(ds = [{SV001, An, 3.65}, {SV002, Binh, 3.80}, {SV003, Cuong, 3.65}])',
      trace: [
        'sort gọi operator< so sánh GPA giảm dần: SV002 (3.80) đứng đầu.',
        'SV001 (An) và SV003 (Cuong) cùng GPA = 3.65 -> so sánh tên tăng dần: "An" < "Cuong".',
        'In danh sách sau sắp xếp với setprecision(2).'
      ],
      output: 'SV002 Binh 3.80\nSV001 An 3.65\nSV003 Cuong 3.65'
    }
  }
];

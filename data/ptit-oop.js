export const ptitOopTopics = [
  {
    id: 'ptit-oop-class-encapsulation',
    category: 'ptit-oop',
    title: 'Class, Đóng gói (private/public) & Constructor',
    complexity: 'O(1) khởi tạo',
    summary:
      'Ẩn dữ liệu nội bộ bằng phạm vi private, khởi tạo đối tượng an toàn qua hàm tạo (Constructor) và danh sách khởi tạo (Initializer List).',
    keyPoints: [
      'Khác với `struct` (mặc định `public`), thành phần trong `class` mặc định là `private` — cần khai báo rõ `private:` cho thuộc tính và `public:` cho phương thức.',
      'Constructor cùng tên với lớp, không có kiểu trả về; nên dùng danh sách khởi tạo `: ten(ten), gpa(gpa)` để tối ưu.',
      'Cung cấp các phương thức `getter` (đánh dấu `const`) và `setter` để kiểm soát tính hợp lệ khi thay đổi dữ liệu.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

class SinhVien {
private:
    string ma, ten;
    double gpa;

public:
    SinhVien() : ma(""), ten(""), gpa(0.0) {}
    SinhVien(string ma, string ten, double gpa)
        : ma(move(ma)), ten(move(ten)), gpa(gpa) {}

    double getGpa() const { return gpa; }
    void setGpa(double val) {
        if (val >= 0.0 && val <= 4.0) gpa = val;
    }

    void display() const {
        cout << ma << " | " << ten << " | "
             << fixed << setprecision(2) << gpa << '\\n';
    }
};

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    SinhVien sv("B23DCCN001", "Nguyen Van A", 3.55);
    sv.setGpa(3.75);
    sv.display();
    return 0;
}`,
    tags: ['ptit', 'oop', 'class', 'encapsulation', 'constructor'],
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(SinhVien("B23DCCN001", "Nguyen Van A", 3.55))',
      trace: [
        'Constructor khởi tạo ma = "B23DCCN001", ten = "Nguyen Van A", gpa = 3.55.',
        'setGpa(3.75) kiểm tra 0.0 <= 3.75 <= 4.0 hợp lệ -> cập nhật gpa = 3.75.',
        'display() in thông tin định dạng gpa với setprecision(2).'
      ],
      output: 'B23DCCN001 | Nguyen Van A | 3.75'
    }
  },
  {
    id: 'ptit-oop-operator-overloading',
    category: 'ptit-oop',
    title: 'Nạp chồng toán tử (>>, <<, +, <)',
    complexity: 'O(log(max)) với Phân số',
    summary:
      'Định nghĩa hành vi cho các toán tử chuẩn trên đối tượng tự tạo bằng hàm thành viên hoặc hàm bạn (friend) để viết code tự nhiên như kiểu nguyên thủy.',
    keyPoints: [
      'Toán tử nhập `>>` và xuất `<<` BẮT BUỘC khai báo bằng hàm bạn `friend istream& operator>>(istream &in, T &obj)` và `friend ostream& operator<<(ostream &out, const T &obj)` (trả về tham chiếu stream để nối chuỗi `cin >> a >> b`).',
      'Toán tử `+` trả về một đối tượng mới (không sửa `this`), đánh dấu `const` hoặc viết dạng `friend`.',
      'Toán tử `<` dùng trực tiếp cho `std::sort` hoặc `std::set` / `std::map`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;
using ll = long long;

class PhanSo {
private:
    ll tu, mau;

    void rutGon() {
        ll g = std::gcd(abs(tu), abs(mau));
        tu /= g;
        mau /= g;
        if (mau < 0) { tu = -tu; mau = -mau; }
    }

public:
    PhanSo(ll t = 0, ll m = 1) : tu(t), mau(m) { rutGon(); }

    PhanSo operator+(const PhanSo &o) const {
        return PhanSo(tu * o.mau + o.tu * mau, mau * o.mau);
    }

    bool operator<(const PhanSo &o) const {
        return (__int128)tu * o.mau < (__int128)o.tu * mau;
    }

    friend istream& operator>>(istream &in, PhanSo &p) {
        in >> p.tu >> p.mau;
        p.rutGon();
        return in;
    }

    friend ostream& operator<<(ostream &out, const PhanSo &p) {
        return out << p.tu << '/' << p.mau;
    }
};

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    PhanSo a(1, 3), b(1, 6);
    PhanSo c = a + b;
    cout << a << " + " << b << " = " << c << '\\n';
    cout << "b < a ? " << (b < a) << '\\n';
    return 0;
}`,
    tags: ['ptit', 'oop', 'operator-overloading', 'friend'],
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(a = 1/3, b = 1/6)',
      trace: [
        'Constructor rút gọn a = 1/3, b = 1/6.',
        'a + b gọi operator+: tính PhanSo(1*6 + 1*3, 3*6) = PhanSo(9, 18) -> tự rút gọn thành 1/2.',
        'b < a gọi operator<: 1*3 < 1*6 (3 < 6) -> true (1).'
      ],
      output: '1/3 + 1/6 = 1/2\nb < a ? 1'
    }
  },
  {
    id: 'ptit-oop-inheritance',
    category: 'ptit-oop',
    title: 'Kế thừa cơ bản (Inheritance & Virtual Method)',
    complexity: 'O(1)',
    summary:
      'Tái sử dụng thuộc tính và phương thức từ lớp cha (Base Class) sang lớp con (Derived Class), kết hợp từ khóa protected và virtual.',
    keyPoints: [
      'Phạm vi `protected` cho phép lớp con truy cập trực tiếp nhưng vẫn ẩn với bên ngoài.',
      'Constructor lớp con gọi constructor lớp cha qua danh sách khởi tạo: `SinhVien(...) : Nguoi(ten, namSinh), maSV(...)`.',
      'Đánh dấu phương thức lớp cha là `virtual` (và `override` ở lớp con) kèm `virtual ~Nguoi() = default;` để đảm bảo đa hình chính xác khi dùng con trỏ lớp cha.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

class Nguoi {
protected:
    string ten;
    int namSinh;

public:
    Nguoi(string ten, int namSinh) : ten(move(ten)), namSinh(namSinh) {}
    virtual ~Nguoi() = default;

    virtual void inThongTin() const {
        cout << ten << " (" << namSinh << ")";
    }
};

class SinhVien : public Nguoi {
private:
    string maSV;
    double gpa;

public:
    SinhVien(string ten, int namSinh, string maSV, double gpa)
        : Nguoi(move(ten), namSinh), maSV(move(maSV)), gpa(gpa) {}

    void inThongTin() const override {
        cout << maSV << " - ";
        Nguoi::inThongTin();
        cout << " - GPA: " << fixed << setprecision(2) << gpa << '\\n';
    }
};

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    SinhVien sv("Tran Minh B", 2005, "B23DCCN123", 3.60);
    sv.inThongTin();
    return 0;
}`,
    tags: ['ptit', 'oop', 'inheritance', 'virtual', 'override'],
    visual: {
      src: './assets/diagrams/oop-inheritance-vtable.svg',
      alt: 'Sơ đồ kế thừa lớp Nguoi -> SinhVien và ghi đè virtual',
      caption: 'Lớp con SinhVien kế thừa protected ten, namSinh từ Nguoi và override hàm ảo inThongTin().'
    },
    terminal: {
      command: 'g++ -std=c++17 -O2 main.cpp -o main && ./main',
      input: '(SinhVien("Tran Minh B", 2005, "B23DCCN123", 3.60))',
      trace: [
        'Constructor SinhVien gọi trước constructor lớp cha Nguoi("Tran Minh B", 2005).',
        'Khởi tạo thuộc tính riêng maSV = "B23DCCN123", gpa = 3.60.',
        'sv.inThongTin() gọi bản override ở SinhVien, bên trong tái sử dụng Nguoi::inThongTin().'
      ],
      output: 'B23DCCN123 - Tran Minh B (2005) - GPA: 3.60'
    }
  }
];

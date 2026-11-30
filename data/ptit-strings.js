export const ptitStringsTopics = [
  {
    id: 'ptit-str-getline-ignore',
    category: 'ptit-strings',
    title: 'Nhập xâu chuẩn với cin.ignore() & getline',
    complexity: 'O(|S|)',
    summary:
      'Xử lý triệt để lỗi trôi lệnh khi đọc chuỗi có khoảng trắng ngay sau khi nhập số bằng cin >>.',
    keyPoints: [
      'Sau `cin >> t;`, ký tự xuống dòng `\\n` vẫn còn nằm trong bộ đệm bàn phím; nếu gọi `getline(cin, s)` ngay lập tức, `s` sẽ nhận chuỗi rỗng!',
      'Dùng `cin.ignore();` (nếu chỉ có 1 ký tự `\\n`) hoặc an toàn nhất là `getline(cin >> ws, s);` để bỏ qua mọi khoảng trắng và xuống dòng thừa ở đầu.',
      'Không gọi `cin.ignore()` liên tiếp trước MỌI `getline` nếu dòng trước đó đã được đọc bằng `getline`, kẻo bị mất ký tự đầu tiên của dòng tiếp theo!',
      'Chú ý file test Windows (`\\r\\n`) đôi khi để lại ký tự `\\r` cuối xâu nếu đọc nhị phân — có thể cắt bỏ nếu `s.back() == \'\\r\'`.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int t = 1;
    // Giả sử đọc số lượng test trước
    if (cin >> t) {
        cin.ignore(); // Hoặc dùng getline(cin >> ws, s) ở mỗi lượt
        while (t--) {
            string s;
            getline(cin, s);
            if (!s.empty() && s.back() == '\\r') s.pop_back();
            cout << "Line: [" << s << "]\\n";
        }
    }
    return 0;
}`,
    tags: ['ptit', 'strings', 'getline', 'cin-ignore']
  },
  {
    id: 'ptit-str-normalize-stringstream',
    category: 'ptit-strings',
    title: 'Chuẩn hóa họ tên & Tách từ bằng stringstream',
    complexity: 'O(|S|)',
    summary:
      'Bài toán kinh điển trên PTIT: xóa khoảng trắng thừa, viết hoa chữ cái đầu mỗi từ, viết thường các chữ cái còn lại hoặc đảo thứ tự tên.',
    keyPoints: [
      'Đưa toàn bộ xâu về chữ thường bằng `tolower((unsigned char)c)` (luôn ép `unsigned char` để tránh lỗi với ký tự mở rộng).',
      'Tạo `stringstream ss(s);` rồi lặp `while (ss >> word)` — `stringstream` tự động bỏ qua mọi dấu cách thừa ở đầu, giữa và cuối!',
      'Biến đổi chữ cái đầu từ bằng `word[0] = toupper((unsigned char)word[0]);`.',
      'Có thể lưu các từ vào `vector<string> words` để dễ dàng format dạng `Ten, Ho Dem` hoặc tạo email PTIT (`tenhdm@ptit.edu.vn`).'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

string normalizeName(string s) {
    for (char &c : s) {
        c = (char)tolower((unsigned char)c);
    }
    stringstream ss(s);
    string word;
    vector<string> words;
    while (ss >> word) {
        word[0] = (char)toupper((unsigned char)word[0]);
        words.push_back(word);
    }
    string res;
    for (size_t i = 0; i < words.size(); ++i) {
        if (i > 0) res += ' ';
        res += words[i];
    }
    return res;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    string raw = "   nGuYen   vAn    aN  ";
    cout << normalizeName(raw) << '\\n'; // Nguyen Van An
    return 0;
}`,
    tags: ['ptit', 'strings', 'stringstream', 'normalize-name']
  },
  {
    id: 'ptit-str-freq-palindrome',
    category: 'ptit-strings',
    title: 'Đếm tần suất ký tự & Xâu đối xứng (Palindrome)',
    complexity: 'O(|S|)',
    summary:
      'Sử dụng mảng đếm 256 phần tử theo mã ASCII và kỹ thuật hai con trỏ kiểm tra xâu đối xứng hoặc khả năng sắp xếp thành đối xứng.',
    keyPoints: [
      'Khởi tạo `int cnt[256] = {};` (hoặc `cnt[26]` cho chữ cái thường `c - \'a\'`) để đếm tần suất trong `O(1)` mỗi ký tự.',
      'Kiểm tra xâu đối xứng bằng hai con trỏ `l = 0, r = (int)s.size() - 1; while (l < r)` — không cần tạo chuỗi đảo ngược tốn bộ nhớ.',
      'Một xâu có thể hoán vị thành xâu đối xứng khi và chỉ khi có TỐI ĐA 1 ký tự xuất hiện với số lần lẻ.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

bool isPalindrome(const string &s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        if (s[l] != s[r]) return false;
        ++l;
        --r;
    }
    return true;
}

bool canFormPalindrome(const string &s) {
    int cnt[256] = {};
    for (unsigned char c : s) ++cnt[c];
    int oddCount = 0;
    for (int i = 0; i < 256; ++i) {
        if (cnt[i] % 2 != 0) ++oddCount;
    }
    return oddCount <= 1;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    cout << isPalindrome("abccba") << '\\n';      // 1
    cout << canFormPalindrome("aabbcd") << '\\n'; // 0
    return 0;
}`,
    tags: ['ptit', 'strings', 'palindrome', 'frequency']
  },
  {
    id: 'ptit-str-bignum',
    category: 'ptit-strings',
    title: 'Cộng, Trừ & Chia dư số nguyên lớn bằng string',
    complexity: 'O(max(|A|, |B|))',
    summary:
      'Xử lý các bài số nguyên lớn tới 1000 chữ số trên PTIT (vượt quá giới hạn long long) bằng thao tác từng chữ số trên string.',
    keyPoints: [
      'Cộng 2 số không âm: Duyệt từ phải sang trái (`i = a.size() - 1`, `j = b.size() - 1`) với biến nhớ `carry`, đẩy từng chữ số rồi `reverse` kết quả.',
      'Trừ 2 số không âm: Đảm bảo số bị trừ `>=` số trừ trước (so sánh `a.size() < b.size() || (a.size() == b.size() && a < b)` để hoán đổi và ghi nhớ dấu `-`), rồi trừ từng cột với biến mượn `borrow` và cắt các số `0` vô nghĩa ở đầu.',
      'Chia dư số cực lớn `A` cho `m` (`m <= 10^12`): Duyệt từ trái sang phải `rem = (rem * 10 + (c - \'0\')) % m;` — cực ngắn gọn và hay gặp trong bài kiểm tra chia hết hoặc GCD số lớn.'
    ],
    code: `#include <bits/stdc++.h>
using namespace std;

string addBig(const string &a, const string &b) {
    string res;
    int i = (int)a.size() - 1, j = (int)b.size() - 1, carry = 0;
    while (i >= 0 || j >= 0 || carry) {
        int sum = carry;
        if (i >= 0) sum += a[i--] - '0';
        if (j >= 0) sum += b[j--] - '0';
        res.push_back((char)('0' + (sum % 10)));
        carry = sum / 10;
    }
    reverse(res.begin(), res.end());
    return res;
}

string subBigAbs(string a, string b) {
    bool neg = false;
    if (a.size() < b.size() || (a.size() == b.size() && a < b)) {
        swap(a, b);
        neg = true;
    }
    string res;
    int i = (int)a.size() - 1, j = (int)b.size() - 1, borrow = 0;
    while (i >= 0) {
        int diff = (a[i--] - '0') - borrow - (j >= 0 ? b[j--] - '0' : 0);
        if (diff < 0) {
            diff += 10;
            borrow = 1;
        } else {
            borrow = 0;
        }
        res.push_back((char)('0' + diff));
    }
    while (res.size() > 1 && res.back() == '0') res.pop_back();
    if (neg && res != "0") res.push_back('-');
    reverse(res.begin(), res.end());
    return res;
}

long long modBig(const string &a, long long m) {
    long long rem = 0;
    for (char c : a) {
        rem = (rem * 10 + (c - '0')) % m;
    }
    return rem;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    cout << addBig("999999999999999999", "123456") << '\\n';
    cout << subBigAbs("1000", "1234") << '\\n';
    cout << modBig("1234567890123456789012345", 1000000007LL) << '\\n';
    return 0;
}`,
    tags: ['ptit', 'strings', 'bignum', 'modulo']
  }
];

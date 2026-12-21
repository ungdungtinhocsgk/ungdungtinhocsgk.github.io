// Printed page numbers in Tin học 3, Kết nối tri thức với cuộc sống.
export const pages = [4, 5, 9, 13, 18, 25, 30, 34, 38, 42, 46, 50, 55, 59, 63, 67, 71];
export const topics = [
  { first: 1, title: "Máy tính và em" },
  { first: 6, title: "Mạng máy tính và Internet" },
  { first: 7, title: "Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin" },
  { first: 10, title: "Đạo đức, pháp luật và văn hoá trong môi trường số" },
  { first: 11, title: "Ứng dụng tin học" },
  { first: 14, title: "Giải quyết vấn đề với sự trợ giúp của máy tính" },
];

const goals = {
  1: "Nhận biết các dạng thông tin và dùng thông tin để đưa ra quyết định.",
  2: "Phân biệt thông tin nhận được và kết quả xử lí của con người hoặc máy móc.",
  3: "Nêu công việc của từng bộ phận máy tính và biết cách sử dụng điện an toàn.",
  4: "Ngồi đúng tư thế, sử dụng chuột và tắt máy tính đúng cách.",
  6: "Nhận biết những thông tin có thể tìm thấy trên Internet.",
  7: "Biết chia các đồ vật thành từng nhóm để dễ tìm khi cần.",
  8: "Nhận biết cách tổ chức thông tin theo sơ đồ hình cây và tìm tệp trong thư mục.",
  9: "Tạo, đổi tên, xoá thư mục và tìm được tệp cần dùng.",
  10: "Nhận biết thông tin cần giữ riêng và biết cách xử lí khi có tin nhắn lạ.",
  14: "Chia công việc thành các bước nhỏ và sắp xếp các bước theo thứ tự.",
  15: "Biết dùng cách nói “Nếu … thì …” để mô tả việc làm theo điều kiện.",
  16: "Biết lập kế hoạch, chia nhỏ công việc và chỉ dẫn cho rô-bốt thực hiện.",
};

export function pageNumber(number) {
  return `<span class="page-number ${number % 2 ? "odd" : "even"}" aria-label="Trang ${number}">${number}</span>`;
}

export function lessonHeading(n, name) {
  const topic = topics.findIndex(t => t.first === n);
  return `<header class="lesson-heading">
    ${topic < 0 ? "" : `<div class="chapter">Chủ đề ${topic+1}. ${topics[topic].title}</div>`}
    <div class="lesson-name">
      <div class="badge"><span>Bài</span>${n}</div>
      <h1>${name}</h1>
    </div>
    <p class="goals"><strong>Sau bài này em sẽ</strong> ${goals[n].charAt(0).toLowerCase()+goals[n].slice(1)}</p>
  </header>`;
}

const terms = [
  ["B", [
    ["Bài trình chiếu","Các trang được sắp xếp để em trình bày ý tưởng bằng chữ và hình ảnh.",50],
    ["Biểu tượng","Hình nhỏ đại diện cho một phần mềm, tệp hoặc thư mục.",21],
    ["Bộ xử lí","Bộ phận thực hiện các lệnh và xử lí thông tin của máy tính.",14],
  ]],
  ["C", [["Con trỏ chuột","Hình nhỏ trên màn hình di chuyển theo thao tác của em với chuột.",20]]],
  ["K", [
    ["Khởi động máy tính","Bật máy và chờ máy sẵn sàng để làm việc.",21],
    ["Khởi động phần mềm","Mở phần mềm để sử dụng, chẳng hạn bằng cách nháy đúp vào biểu tượng của nó.",22],
  ]],
  ["M", [
    ["Màn hình nền","Màn hình có các biểu tượng để em mở phần mềm, tệp hoặc thư mục.",21],
    ["Mật khẩu","Dãy kí tự bí mật em dùng để đăng nhập vào máy tính hoặc tài khoản.",47],
    ["Máy tính thông dụng","Các loại máy tính thường gặp như máy tính để bàn, máy tính xách tay, máy tính bảng và điện thoại thông minh.",15],
  ]],
  ["T", [["Thiết bị nhớ","Thiết bị lưu thông tin, ví dụ như thẻ nhớ hoặc USB.",47]]],
];

export function glossary() {
  return `<h1>Bảng giải thích thuật ngữ</h1>
    <table aria-label="Bảng giải thích thuật ngữ">
      <thead><tr><th colspan="2">Thuật ngữ</th><th>Giải thích</th><th>Trang</th></tr></thead>
      ${terms.map(([letter, rows]) => `<tbody>
        ${rows.map(([term, meaning, page], i) => `<tr>
          ${i ? "" : `<th rowspan="${rows.length}" scope="rowgroup">${letter}</th>`}
          <th scope="row">${term}</th><td>${meaning}</td><td>${page}</td>
        </tr>`).join("")}
      </tbody>`).join("")}
    </table>
    ${pageNumber(75)}`;
}

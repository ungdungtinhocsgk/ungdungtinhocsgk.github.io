// Exercises follow the lesson order in Tin học 3, Kết nối tri thức.
const quiz = (label, questions) => ({label, kind:"quiz", questions});
const group = (label, prompt, bins, items) => ({label, kind:"group", prompt, bins, items});
const order = (label, prompt, items) => ({label, kind:"order", prompt, items});
const lab = (label, kind, mode) => ({label, kind, mode});
const route = (label, mode) => lab(label,"robot",mode);

// For each question the correct choice is first, then alternatives and feedback.
// Choices and draggable pieces are shuffled on opening a round.
export const lessons = [
  null,
  {title:"Thông tin và quyết định", art:"bulb", tasks:[
    quiz("Em quyết định gì?",[
      ["alarm","Buổi sáng, Minh nghe chuông báo thức và quyết định thức dậy. Điều gì giúp Minh quyết định?","Tiếng chuông báo thức","Chiếc giường","Màu chăn","Tiếng chuông là thông tin cho biết đã đến giờ dậy."],
      ["bell","Em xếp hàng vào lớp sau khi nghe tiếng trống. Đâu là thông tin em nhận được?","Tiếng trống vào lớp","Việc em xếp hàng","Việc em cất bóng","Tiếng trống là thông tin dạng âm thanh. Xếp hàng là việc em quyết định làm."],
      ["motto","Thông tin trong tấm biển ở hành lang lớp học được thể hiện bằng dạng nào?","Chữ","Âm thanh","Mùi hương","Em đọc được lời nhắc nhờ các chữ trên tấm biển."],
      ["trash","Quan sát ba thùng rác. Em bỏ mẩu giấy sạch vào thùng nào?","Thùng màu vàng","Thùng màu đỏ","Thùng màu xanh","Nhãn Giấy loại và hình tờ giấy giúp em chọn đúng thùng."]
    ]),
    group("Dạng thông tin","Xếp mỗi thông tin vào đúng nhóm.",["Chữ","Hình ảnh","Âm thanh"],[
      ["book","Dòng chữ trong sách",0],["image","Ảnh lớp em",1],["bell","Tiếng chuông",2],
      ["music","Tiếng hát",2],["pencil","Tên viết trên nhãn vở",0],["paint","Tranh phong cảnh",1]
    ])
  ]},
  {title:"Xử lí thông tin",art:"brain",tasks:[
    group("Nhận và xử lí","Ghép các tình huống vào hai bước xử lí thông tin.",["Thông tin nhận được","Kết quả xử lí"],[
      ["kite","Thấy dây diều bị chùng",0],["kite","Quyết định chạy để dây căng",1],
      ["tv","Ti vi nhận tín hiệu phím 3",0],["tv","Ti vi chuyển sang kênh 3",1],
      ["book","Nghe bố kể chuyện",0],["message","Định kể lại cho bạn",1]
    ]),
    quiz("Người và máy",[
      ["music","Khi em hát theo nhạc, bộ phận nào kết hợp lời em đọc với giai điệu em nghe?","Bộ não","Đôi mắt","Đôi tai","Mắt và tai nhận thông tin. Bộ não xử lí rồi điều khiển em hát."],
      ["speaker","Em muốn loa đang phát nhạc kêu to hơn. Em gửi lệnh nào?","Tăng âm lượng","Giảm âm lượng","Tạm dừng","Loa nhận lệnh tăng âm lượng và phát nhạc to hơn."],
      ["image","Máy ảnh vừa chụp một bông hoa. Kết quả xử lí là gì?","Một bức ảnh","Tiếng em nói","Cánh hoa ngoài vườn","Máy ghi lại hình ảnh nhận được thành tệp ảnh."]
    ]),
    lab("Điều khiển ti vi","remote")
  ]},
  {title:"Máy tính và em",art:"monitor",tasks:[
    group("Các bộ phận","Kéo từng thiết bị đến đúng công việc của nó.",["Hiển thị hình ảnh","Nhập chữ và số","Di chuyển con trỏ","Xử lí thông tin"],[
      ["monitor","Màn hình",0],["keys","Bàn phím",1],["mouse","Chuột",2],["tower","Bộ xử lí trong thân máy",3]
    ]),
    quiz("An toàn điện",[
      ["plug","Em phát hiện dây chuột bị tuột. Em làm gì trước?","Báo thầy cô","Tự cắm lại","Kéo mạnh dây","Hãy để người lớn kiểm tra và nối thiết bị."],
      ["clean","Em nên dùng gì để làm sạch bụi trên bàn phím đã tắt?","Chổi mềm khô","Khăn ướt","Bình xịt nước","Chổi mềm khô giúp phủi bụi an toàn."],
      ["computer","Có mùi khét gần máy tính. Em xử lí thế nào?","Rời xa và báo người lớn","Tự rút phích cắm","Tiếp tục chơi","Rời khỏi nơi nguy hiểm và báo ngay cho người lớn."],
      ["monitor","Trên máy tính bảng, bộ phận nào vừa hiện hình vừa nhận thao tác của ngón tay?","Màn hình cảm ứng","Loa","Máy ảnh","Màn hình cảm ứng vừa hiển thị thông tin vừa nhận thao tác."]
    ]),
    lab("Ai nhanh – Ai đúng","devices")
  ]},
  {title:"Làm việc với máy tính",art:"computer",tasks:[
    quiz("Tư thế và thao tác",[
      ["monitor","Khi ngồi thẳng lưng, mắt nên cách màn hình khoảng bao xa?","50 đến 80 cm","10 đến 15 cm","5 đến 10 cm","Để màn hình ngang tầm mắt, cách mắt khoảng 50 đến 80 cm."],
      ["clock","Em đã dùng máy tính liên tục khoảng 30 phút. Em nên làm gì?","Nghỉ ngơi, nhìn ra xa","Ngồi gần hơn","Tiếp tục thêm hai giờ","Nghỉ ngắn giúp mắt và cơ thể thư giãn."],
      ["mouse","Muốn chuyển biểu tượng sang chỗ khác trên màn hình, em dùng thao tác nào?","Kéo thả","Nháy đúp","Nháy phải","Giữ nút trái, di chuyển đến chỗ mới rồi thả tay."],
      ["folder","Để mở thư mục trên màn hình nền bằng chuột, em làm gì?","Nháy đúp nút trái","Giữ nút phải","Lăn con lăn","Nháy nhanh hai lần nút trái trên biểu tượng thư mục."]
    ]),
    order("Tắt máy đúng cách","Chọn lần lượt các bước tắt máy tính để bàn có màn hình rời.",[
      ["computer","Đóng các phần mềm đang mở"],["monitor","Mở bảng chọn Start"],["plug","Chọn Power"],["clock","Chọn Shut down và đợi máy tắt"],["monitor","Tắt màn hình rời"]
    ]),
    lab("Thực hành trên máy","desktop")
  ]},
  {title:"Sử dụng bàn phím",art:"keys",url:"/cong-cu/luyen-go/"},
  {title:"Khám phá thông tin trên Internet",art:"globe",tasks:[
    quiz("Em tìm thông tin",[
      ["forecast","Quan sát dự báo thời tiết. Thứ Hai, lớp An nên tổ chức lễ kết nạp Đội ở đâu?","Trong phòng học an toàn","Dưới gốc cây","Ngoài sân","Thông tin thời tiết giúp lớp chọn nơi tránh mưa dông."],
      ["scarf","Quan sát kết quả tìm kiếm. An muốn tìm hiểu điều gì?","Cách thắt khăn quàng đỏ","Cửa hàng bán khăn","Màu em yêu thích","Từ khoá sát điều cần biết giúp tìm đúng hướng dẫn."],
      ["message","Một trang hiện hình ảnh làm em lo lắng. Em nên làm gì?","Đóng trang và báo người lớn","Gửi cho bạn","Nháy vào quảng cáo","Hãy nhờ người lớn mà em tin tưởng hỗ trợ."],
      ["book","Hai trang đưa ra thông tin khác nhau. Em làm gì?","Nhờ thầy cô đối chiếu nguồn tin","Tin ngay trang đầu","Chọn trang nhiều màu","Thông tin trên Internet cần được kiểm tra trước khi sử dụng."]
    ]),
    group("Internet giúp gì?","Phân loại việc cần kết nối mạng và việc có thể làm ngay trên máy.",["Cần Internet","Có thể làm ngoại tuyến"],[
      ["message","Gọi video cho người thân ở xa",0],["rain","Xem dự báo mới trên mạng",0],["globe","Tìm tin mới trên báo mạng",0],
      ["image","Mở ảnh đã lưu trên máy",1],["keys","Gõ chữ trong phần mềm đã cài",1],["folder","Tạo thư mục trên ổ D",1]
    ])
  ]},
  {title:"Sắp xếp để dễ tìm",art:"books",tasks:[
    group("Nơi sinh sống","Đưa từng con vật vào nhóm thích hợp.",["Dưới nước","Trên cạn"],[
      ["shark","Cá mập",0],["shrimp","Tôm",0],["fish","Cá hề",0],["cat","Mèo",1],["horse","Ngựa",1],["dog","Chó",1],["elephant","Voi",1],["lion","Sư tử",1]
    ]),
    group("Chia nhóm nhỏ","Chia tiếp nhóm con vật sống trên cạn.",["Thường nuôi trong nhà","Động vật hoang dã"],[
      ["cat","Mèo",0],["dog","Chó",0],["horse","Ngựa",0],["elephant","Voi",1],["lion","Sư tử",1]
    ]),
    group("Gian hàng rau quả","Xếp thực phẩm vào đúng quầy.",["Củ","Quả","Rau"],[
      ["longan","Nhãn",1],["melon","Dưa hấu",1],["turnip","Su hào",0],["carrot","Cà rốt",0],["leaf","Mồng tơi",2],["jack","Mít",1],["grapes","Nho",1],["potato","Khoai tây",0],["cabbage","Bắp cải",2],["aubergine","Cà tím",1]
    ])
  ]},
  {title:"Sơ đồ hình cây. Tổ chức thông tin trong máy tính",art:"tree",tasks:[
    group("Cây thư mục","Xếp các tệp vào ba thư mục con của thư mục Học tập.",["Hình ảnh","Văn bản","Âm thanh"],[
      ["image","San truong.jpg",0],["picture","Binh minh.png",0],["paper","Bai tho.docx",1],["paper","Ghi chu.txt",1],["speaker","Tieng mua.wav",2],["music","Quoc ca.mp3",2]
    ]),
    lab("Tìm theo sơ đồ","files","find"),
    lab("Dán sở thích","tree")
  ]},
  {title:"Thực hành với tệp và thư mục trong máy tính",art:"folder",tasks:[
    lab("Tạo thư mục","files","build"),lab("Đổi tên và xoá","files","edit"),lab("Tìm tệp","files","find"),lab("Giá sách của em","files","shelf")
  ]},
  {title:"Bảo vệ thông tin khi dùng máy tính",art:"lock",tasks:[
    group("Giữ thông tin riêng","Thông tin nào cần giữ riêng, thông tin nào đã được công bố cho mọi người?",["Giữ riêng","Đã công khai"],[
      ["secret","Mật khẩu tài khoản",0],["house","Địa chỉ nhà em",0],["message","Số điện thoại của bố",0],["bank","Thông tin thẻ ngân hàng",0],["rain","Dự báo trên bản tin",1],["book","Tên sách đã xuất bản",1],["clock","Giờ mở cửa công viên",1]
    ]),
    quiz("Tin nhắn lạ",[
      ["mail","Một người lạ gửi tệp và hứa tặng quà nếu em mở. Em làm gì?","Không mở và báo người lớn","Tải về ngay","Chuyển cho bạn","Tệp từ người lạ có thể gây hại cho máy."],
      ["secret","Bạn cùng lớp hỏi mật khẩu để chơi hộ em. Em nên làm gì?","Giữ kín mật khẩu","Gửi cho bạn","Viết lên bảng","Mật khẩu giúp bảo vệ tài khoản của em."],
      ["image","Em muốn gửi ảnh của bạn cho nhóm lớp. Em làm gì trước?","Xin phép bạn và hỏi người lớn","Gửi ngay","Đăng công khai","Hãy tôn trọng quyền riêng tư của bạn trong ảnh."],
      ["usb","Khi máy không có Internet, đồ vật nào có thể giúp người lớn chuyển tệp?","USB","Chuột","Loa","USB có thể lưu và chuyển tệp giữa các máy tính."]
    ])
  ]},
  null, // Bài 11 is taught directly in PowerPoint.
  {title:"Tìm hiểu về thế giới tự nhiên",art:"rocket",url:"/cong-cu/kham-pha-tu-nhien/"},
  {title:"Luyện tập sử dụng chuột",art:"mouse",url:"/cong-cu/luyen-chuot/"},
  {title:"Em thực hiện công việc như thế nào?",art:"robot",tasks:[
    route("Rô-bốt về đích","flag"),route("Nhặt sách","book"),
    order("Đánh răng","Chọn các việc nhỏ theo thứ tự khi đánh răng.",[
      ["cup","Chuẩn bị bàn chải và cốc nước"],["paste","Lấy kem lên bàn chải"],["brush","Chải đều các mặt răng"],["rinse","Súc miệng"],["wash","Rửa sạch và cất bàn chải"]
    ]),
    order("Vẽ ngôi nhà","Vẽ ngôi nhà theo từng bước, hoàn thành cửa ra vào trước khi thêm cửa sổ.",[
      ["house","Vẽ khung nhà và mái nhà"],["pencil","Vẽ khung cửa ra vào"],["pencil","Vẽ cánh cửa vào khung"],["house","Thêm hai cửa sổ"]
    ])
  ]},
  {title:"Công việc được thực hiện theo điều kiện",art:"traffic",tasks:[
    group("Nếu … thì …","Ghép mỗi điều kiện với việc em sẽ làm.",["Thì em thức dậy","Thì em dừng lại","Thì em báo người lớn","Thì em dùng chổi mềm phủi bụi"],[
      ["alarm","Nếu chuông báo thức buổi sáng reo",0],["traffic","Nếu đèn đi bộ màu đỏ",1],["plug","Nếu phích cắm điện bị lỏng",2],["clean","Nếu máy tính bị bụi bẩn",3]
    ]),
    route("Nếu chọn sách","branchBook"),route("Nếu chọn quả cầu","branchBall"),
    group("Phân loại rác","Nếu có từng loại rác này, em sẽ bỏ vào thùng nào?",["Rác hữu cơ","Giấy loại","Rác khác"],[
      ["leaf","Lá cây",0],["melon","Vỏ dưa hấu",0],["paper","Giấy sạch",1],["books","Bìa các-tông sạch",1],["bottle","Chai nhựa",2],["brush","Bàn chải cũ",2]
    ])
  ]},
  {title:"Công việc của em và sự trợ giúp của máy tính",art:"flower",tasks:[
    route("Em làm rô-bốt","collect"),
    order("Lập kế hoạch","Sắp xếp các bước trồng hoa trong chậu của nhóm em.",[
      ["plant","Chuẩn bị chậu, đất và cây"],["pot","Cho đất vào chậu, tạo hố nhỏ"],["flower","Đặt cây vào hố và lấp đất"],["water","Tưới nước cho cây vừa trồng"]
    ])
  ]}
];


// Source page of each activity, in the order shown on its lesson tabs.
const activityPages = {
  1:[5,7], 2:[10,12,11], 3:[17,17,13], 4:[18,23,22], 6:[32,33],
  7:[36,36,37], 8:[39,40,38], 9:[43,44,45,45], 10:[47,48],
  14:[66,66,65,64], 15:[69,70,70,70], 16:[74,71]
};
for (const [n,pages] of Object.entries(activityPages)) {
  lessons[n].tasks.forEach((task,i)=>task.page=pages[i]);
}

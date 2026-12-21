const group=(label,page,prompt,bins,items)=>({kind:"group",label,page,prompt,bins,items});
const order=(label,page,prompt,items)=>({kind:"order",label,page,prompt,items});
const quiz=(label,page,questions)=>({kind:"quiz",label,page,questions});
const lab=(kind,label,page,prompt,mode)=>({kind,label,page,prompt,mode});
const code=(label,page,mode,prompt)=>lab("studio",label,page,prompt,mode);

export const lessons = [
  ["1","Phần cứng và phần mềm máy tính",5,[
    group("Phần cứng hay phần mềm?",9,"Kéo mỗi thẻ vào đúng nhóm.",["Phần cứng","Phần mềm"],[
      ["monitor","Màn hình máy tính xách tay",0],["disk","Ổ đĩa cứng",0],["printer","Máy in",0],["keys","Ứng dụng luyện gõ",1],
      ["mouse","Chuột máy tính",0],["rocket","Trò chơi khám phá vũ trụ",1],["slides","Phần mềm trình chiếu",1],["speaker","Loa",0]]),
    quiz("Sử dụng đúng cách",9,[
      ["computer","Em nên đặt máy tính ở đâu?","Nơi khô ráo, thoáng mát","Sát bình nước","Dưới ánh nắng gắt","Tránh nước và nhiệt độ cao để bảo vệ máy."],
      ["keys","Sau giờ học, em làm gì để bảo vệ bàn phím?","Cất sách sang bên cạnh","Đặt cặp lên bàn phím","Rửa bàn phím bằng nước","Vật nặng có thể làm hỏng phím."],
      ["music","Máy có loa nhưng chưa mở phần mềm phát nhạc. Em làm gì để nghe bài hát đã lưu?","Mở bài hát bằng phần mềm nghe nhạc","Chạm vào loa","Tắt máy tính","Phần mềm điều khiển phần cứng để phát âm thanh."]])
  ]],
  ["2","Gõ bàn phím đúng cách",10,[
    lab("fingers","Ngón nào, phím nào?",13,"Chọn ngón tay phụ trách phím đang sáng trên hàng số."),
    order("Gõ hàng phím số",13,"Sắp xếp ba bước gõ một phím số.",[["keys","Đặt tay trên hàng phím cơ sở"],["keys","Vươn đúng ngón lên gõ số"],["keys","Đưa ngón về vị trí xuất phát"]])
  ]],
  ["3","Thông tin trên trang web",14,[
    lab("links","Tìm siêu liên kết",17,"Di chuyển chuột trên trang mẫu. Chọn hai vị trí có con trỏ hình bàn tay."),
    group("Các loại thông tin",17,"Ghép từng phần của trang web với dạng thông tin.",["Văn bản","Hình ảnh","Âm thanh","Video"],[
      ["paper","Lời giới thiệu",0],["picture","Ảnh đêm hội",1],["music","Bản thu tiếng trống",2],["video","Đoạn phim múa lân",3]]),
    quiz("An toàn trên mạng",16,[
      ["message","Một trang hiện lời bình luận khiến em sợ. Em nên làm gì?","Đóng trang và báo người lớn","Trả lời người lạ","Mở thêm các liên kết","Nhờ thầy cô hoặc cha mẹ hỗ trợ khi gặp nội dung xấu."],
      ["lock","Trang lạ đòi địa chỉ nhà để nhận quà. Em chọn cách nào?","Đóng trang và không gửi thông tin","Nhập địa chỉ","Gửi địa chỉ của bạn","Em cần giữ kín thông tin riêng của mình và của bạn."]])
  ]],
  ["4","Tìm kiếm và trao đổi thông tin",18,[
    lab("search","Chọn từ khóa",21,"Tìm Văn Miếu – Quốc Tử Giám bằng từ khóa phù hợp rồi đọc và chọn kết quả."),
    order("Các bước tìm kiếm",20,"Đặt các việc theo trình tự tìm kiếm thông tin.",[["bulb","Xác định từ khóa"],["globe","Mở máy tìm kiếm"],["keys","Nhập từ khóa và nhấn Enter"],["book","Xem và chọn kết quả phù hợp"]])
  ]],
  ["5","Thao tác với tệp và thư mục",22,[
    lab("files","Chuyển nhóm",22,"Chuyển thư mục Thu An từ Nhom 1 sang Nhom 2 như Hình 15.", "move"),
    lab("files","Cây thư mục",26,"Tạo và sắp xếp các thư mục theo Hình 22. Dùng Copy, Cut, Paste hoặc phím tắt.", "tree")
  ]],
  ["6","Sử dụng phần mềm khi được phép",27,[
    group("Phần mềm miễn phí",29,"Phân loại các phần mềm trong máy của An theo ví dụ trong sách.",["Miễn phí","Cần trả phí"],[
      ["paper","Word bản cài đặt Office",1],["keys","UniKey",0],["keys","Kiran’s Typing Tutor",0],["rocket","Kids Games Learning Science",0]]),
    quiz("Quyền sử dụng",29,[
      ["lock","Em cần một phần mềm có thu phí để làm bài. Em nên làm gì?","Hỏi người lớn về giấy phép sử dụng","Dùng bản sao trái phép","Mượn mật khẩu của bạn","Có thể nhờ thầy cô giới thiệu phần mềm miễn phí phù hợp."],
      ["computer","Vì sao cần dùng phần mềm có bản quyền hợp lệ?","Tôn trọng tác giả và nhận hỗ trợ","Để máy luôn hết lỗi","Để tự do bán lại mọi bản sao","Dùng đúng giấy phép giúp bảo vệ người tạo ra phần mềm."]])
  ]],
  ["12A","Thực hành đa phương tiện",52,[
    lab("media","Tết ba miền",52,"Mở phim, thử tạm dừng, tua và điều chỉnh âm thanh. Em nhớ phong tục nào?","tet"),
    lab("media","Sự tích quả dưa hấu",54,"Xem phim rồi kể lại cách Mai An Tiêm tìm được giống dưa.","dua")
  ]],
  ["12B","Phần mềm luyện gõ bàn phím",55,[
    lab("typing","Kids Typing",55,"Chọn Kids Typing để gõ chữ hoa, từ, tên màu và số. Chọn Typing Practice để luyện kí tự trên hàng số.")
  ]],
  ["13","Chơi với máy tính",59,[
    code("Điều khiển rô-bốt",61,"Robot","Mở Robot, nháy cờ xanh để chạy, nút đỏ để dừng. Quan sát đường đi của mèo."),
    code("Trò chơi",62,"Trochoi","Nháy cờ xanh rồi dùng các phím mũi tên hoặc chạm sân khấu để mèo nhặt đủ 5 sao.")
  ]],
  ["14","Khám phá môi trường lập trình trực quan",63,[
    code("Vẽ hình vuông",65,"Robot 2","Thêm Bút vẽ. Cho mèo đi 100 bước, quay phải 90° và đợi 1 giây, lặp lại 4 lần."),
    code("Vẽ tam giác",67,"TamGiac","Cho mèo vẽ ba cạnh bằng nhau, sau mỗi cạnh quay phải 120°.")
  ]],
  ["15","Tạo chương trình máy tính để diễn tả ý tưởng",68,[
    code("Chú chó đáng yêu",69,"ChuCho","Xóa mèo, chọn chó và khu vườn. Cho chó tới vị trí ngẫu nhiên, bật lại khi chạm cạnh rồi sủa."),
    code("Bể cá cảnh",71,"ChuCa","Thay mèo bằng cá, chọn nền dưới nước. Cho cá di chuyển ngẫu nhiên, bật lại khi chạm cạnh và phát tiếng nước.")
  ]],
  ["16","Chương trình của em",72,[
    code("Đuổi bắt",72,"DuoiBat","Thêm bướm, cho bướm lướt đến vị trí ngẫu nhiên. Sửa lệnh của chó để đuổi theo bướm."),
    code("Đàn cá",74,"DanCa","Thêm cá vào bể, lập trình để các chú cá cùng bơi khi bấm cờ xanh."),
    code("Bọ dừa",74,"ChuNhat","Thêm bọ dừa, xóa mèo. Cho bọ dừa vẽ hình chữ nhật có hai cạnh dài và hai cạnh ngắn."),
    code("Bọ cánh cứng",74,"BacThang","Vẽ đường bậc thang như Hình 77. Đi xuống rồi sang phải, mỗi đoạn dài 60 bước.")
  ]]
].map(([id,title,page,tasks])=>({id,title,page,tasks}));

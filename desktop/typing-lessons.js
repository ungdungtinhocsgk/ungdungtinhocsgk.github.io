export const typingKeyLessons = [
  ["key-01", "Hai phím có gờ F và J", "ff jj fj jf ff jj fj jf", "Đặt hai ngón trỏ trên phím có gờ F và J."],
  ["key-02", "Hàng phím cơ sở", "asdf jkl; asdf jkl; fj dk sl a;", "Giữ các ngón trên hàng phím cơ sở."],
  ["key-03", "Hàng phím trên", "qwer tyui op qwer tyui op", "Vươn ngón lên hàng chữ trên rồi đưa về vị trí nghỉ."],
  ["key-04", "Hàng phím dưới", "zxcv bnm zxcv bnm cv bn zm", "Đưa ngón xuống hàng chữ dưới rồi đưa về vị trí nghỉ."],
  ["key-05", "Hàng phím số", "12345 67890 10203 40506 70809", "Sử dụng hàng số phía trên các phím chữ."],
  ["key-06", "Kết hợp các hàng phím", "ban phim may tinh lop hoc vui", "Kết hợp các hàng phím và dùng ngón cái cho dấu cách."],
];

export function typingKeyLessonTitle(id) {
  return typingKeyLessons.find(([lessonId]) => lessonId === id)?.[1];
}

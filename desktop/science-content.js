function card(id, name, detail) {
  return { id, name, detail };
}

export const planets = [
  card("mercury", "Sao Thủy", "Hành tinh nhỏ nhất và ở gần Mặt Trời nhất."),
  card("venus", "Sao Kim", "Lớp khí quyển dày giữ nhiệt, khiến Sao Kim nóng nhất trong tám hành tinh."),
  card("earth", "Trái Đất", "Nơi chúng ta sống. Nước bao phủ phần lớn bề mặt Trái Đất."),
  card("mars", "Sao Hỏa", "Bụi đá chứa ôxít sắt tạo nên sắc đỏ của Sao Hỏa."),
  card("jupiter", "Sao Mộc", "Hành tinh lớn nhất. Vết Đỏ Lớn là một cơn bão khổng lồ."),
  card("saturn", "Sao Thổ", "Vành đai sáng xung quanh hành tinh gồm nhiều mảnh băng và đá."),
  card("uranus", "Sao Thiên Vương", "Trục quay nghiêng nhiều đến mức hành tinh dường như quay nằm ngang."),
  card("neptune", "Sao Hải Vương", "Ở xa Mặt Trời nhất trong tám hành tinh và có những cơn gió rất mạnh."),
];

export const animals = {
  ladybug: {
    name: "Bọ rùa",
    stages: [
      card("egg", "Trứng", "Bọ rùa cái thường đẻ từng cụm trứng nhỏ trên lá cây."),
      card("larva", "Ấu trùng", "Ấu trùng nở ra khỏi trứng, ăn và lớn lên qua nhiều lần lột xác."),
      card("pupa", "Nhộng", "Ấu trùng bám vào cây và hóa nhộng. Cơ thể biến đổi bên trong lớp vỏ."),
      card("adult", "Trưởng thành", "Bọ rùa chui ra khỏi vỏ nhộng. Khi trưởng thành, bọ rùa có thể sinh sản."),
    ],
  },
  salmon: {
    name: "Cá hồi",
    stages: [
      card("egg", "Trứng", "Nhiều loài cá hồi đẻ trứng trong ổ sỏi ở suối nước ngọt."),
      card("hatchling", "Cá mới nở", "Cá mới nở mang túi noãn hoàng để lấy chất dinh dưỡng."),
      card("young", "Cá non", "Cá non tự tìm thức ăn. Nhiều loài cá hồi di chuyển ra biển khi đủ lớn."),
      card("adult", "Trưởng thành", "Nhiều cá hồi trưởng thành trở về sông suối để sinh sản."),
    ],
  },
  turtle: {
    name: "Rùa biển",
    stages: [
      card("egg", "Trứng", "Rùa biển cái lên bãi cát để đẻ trứng trong tổ."),
      card("hatchling", "Rùa mới nở", "Rùa con bò ra khỏi tổ trên bãi cát và hướng về phía biển."),
      card("young", "Rùa non", "Rùa non tìm thức ăn và lớn dần trong đại dương."),
      card("adult", "Trưởng thành", "Rùa biển cái trưởng thành có thể quay lại bãi biển để đẻ trứng."),
    ],
  },
};

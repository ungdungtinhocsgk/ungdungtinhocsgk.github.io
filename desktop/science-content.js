function card(id, name, detail) {
  return { id, name, detail };
}

export const planets = [
  card("mercury", "Thủy tinh", "Hành tinh nhỏ nhất và ở gần Mặt Trời nhất."),
  card("venus", "Kim tinh", "Đây là hành tinh nóng nhất. Nhìn từ Trái Đất, Kim tinh sáng hơn các hành tinh khác."),
  card("earth", "Trái Đất", "Nơi chúng ta sống. Nước bao phủ phần lớn bề mặt Trái Đất."),
  card("mars", "Hỏa tinh", "Bụi đá chứa ôxít sắt tạo nên sắc đỏ của Sao Hỏa."),
  card("jupiter", "Mộc tinh", "Hành tinh lớn nhất. Vết Đỏ Lớn là một cơn bão khổng lồ."),
  card("saturn", "Thổ tinh", "Vành đai sáng xung quanh hành tinh gồm nhiều mảnh băng và đá."),
  card("uranus", "Thiên Vương tinh", "Trục quay nghiêng nhiều đến mức hành tinh dường như quay nằm ngang."),
  card("neptune", "Hải Vương tinh", "Ở xa Mặt Trời nhất trong tám hành tinh và có những cơn gió rất mạnh."),
];

export const animals = {
  butterfly: {
    name: "Bướm",
    stages: [
      card("egg", "Trứng", "Bướm cái đẻ trứng trên cây. Cây đó có thể là nguồn thức ăn của sâu sau khi trứng nở."),
      card("larva", "Sâu bướm", "Sâu mới nở ăn lá và lớn lên qua nhiều lần lột xác."),
      card("pupa", "Nhộng", "Sâu hóa nhộng. Cơ thể biến đổi thành bướm bên trong lớp vỏ nhộng."),
      card("adult", "Bướm trưởng thành", "Bướm ra khỏi vỏ nhộng, duỗi cánh và có thể sinh sản."),
    ],
  },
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
  chicken: {
    name: "Gà",
    stages: [
      card("egg", "Trứng", "Gà mái ấp trứng. Nếu trứng đã được thụ tinh, phôi gà có thể phát triển bên trong."),
      card("hatchling", "Gà mới nở", "Gà con mổ vỏ trứng để chui ra. Lúc mới nở, cơ thể còn phủ lông tơ."),
      card("young", "Gà non", "Gà non phát triển lông vũ và lớn dần."),
      card("adult", "Gà trưởng thành", "Gà đã lớn đủ để sinh sản. Gà mái có thể đẻ trứng."),
    ],
  },
  frog: {
    name: "Ếch",
    stages: [
      card("egg", "Trứng", "Nhiều loài ếch đẻ trứng trong nước. Một lớp chất nhầy bao quanh các trứng."),
      card("larva", "Nòng nọc", "Nòng nọc nở ra từ trứng, sống trong nước và bơi bằng đuôi."),
      card("young", "Ếch con còn đuôi", "Nòng nọc mọc chân. Chiếc đuôi ngắn dần khi nó chuyển thành ếch con."),
      card("adult", "Ếch trưởng thành", "Ếch trưởng thành có bốn chân, không còn đuôi và có thể sinh sản."),
    ],
  },
};

export const missionCrew = { lam: "Lâm", cat: "Mèo Mi", mai: "Mai" };
export const missionEquipment = [
  { id: "left", name: "Tên lửa đẩy" },
  { id: "tank", name: "Bình nhiên liệu" },
  { id: "right", name: "Tên lửa đẩy" },
  { id: "shuttle", name: "Tàu con thoi" },
];

export const stageLabels = {
  butterfly: ["Eggs", "Caterpillar", "Pupa", "Butterfly"],
  ladybug: ["Eggs", "Larva", "Pupa", "Ladybug"],
  chicken: ["Egg", "Hatchling", "Chick", "Chicken"],
  salmon: ["Eggs", "Alevin", "Fry", "Salmon"],
  turtle: ["Eggs", "Hatchling", "Juvenile", "Sea turtle"],
  frog: ["Eggs", "Tadpole", "Froglet", "Frog"],
};

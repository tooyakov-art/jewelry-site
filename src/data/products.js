// Mock данные товаров
export const products = [
  {
    id: 1,
    name: "Кольцо с бриллиантом",
    price: 450000,
    carats: 0.5,
    cut: "Круглая",
    metal: "Золото 585",
    weight: "3.2г",
    article: "RNG-001",
    images: ["/img/ring1.jpg", "/img/ring1-2.jpg"],
    description: "Изящное кольцо с бриллиантом круглой огранки",
    inStock: true
  },
  {
    id: 2,
    name: "Серьги с сапфирами",
    price: 680000,
    carats: 1.2,
    cut: "Овальная",
    metal: "Белое золото 585",
    weight: "4.5г",
    article: "ERG-002",
    images: ["/img/earrings1.jpg"],
    description: "Элегантные серьги с натуральными сапфирами",
    inStock: true
  },
  {
    id: 3,
    name: "Подвеска с изумрудом",
    price: 320000,
    carats: 0.8,
    cut: "Изумрудная",
    metal: "Золото 750",
    weight: "2.8г",
    article: "PND-003",
    images: ["/img/pendant1.jpg"],
    description: "Утончённая подвеска с изумрудом",
    inStock: false
  },
  {
    id: 4,
    name: "Браслет с бриллиантами",
    price: 1200000,
    carats: 2.5,
    cut: "Круглая",
    metal: "Платина",
    weight: "15.0г",
    article: "BRC-004",
    images: ["/img/bracelet1.jpg", "/img/bracelet1-2.jpg"],
    description: "Роскошный браслет с дорожкой бриллиантов",
    inStock: true
  }
];

export const cuts = ["Круглая", "Овальная", "Изумрудная", "Принцесса", "Маркиз"];

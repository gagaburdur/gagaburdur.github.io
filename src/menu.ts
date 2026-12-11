export interface Allergens {
  gluten: boolean;
  susam: boolean;
  yumurta: boolean;
  hardal: boolean;
  sut: boolean;
  soya: boolean;
  kuruyemis: boolean;
  yerfistigi: boolean;
  kabuklu: boolean;
  balik: boolean;
  yemis: boolean;
  kereviz: boolean;
}

export interface MenuItem {
  name: string;
  description: string;
  price: number;
  allergens: Allergens;
  disabled?: boolean;
}

export interface Extra {
  name: string;
  price: number;
}

export interface MenuCategory {
  category: string;
  disabled?: boolean;
  icon?: string;
  items: MenuItem[];
  extras?: Extra[];
}

const noAllergens: Allergens = {
  gluten: false,
  susam: false,
  yumurta: false,
  hardal: false,
  sut: false,
  soya: false,
  kuruyemis: false,
  yerfistigi: false,
  kabuklu: false,
  balik: false,
  yemis: false,
  kereviz: false,
};

const a = (overrides: Partial<Allergens>): Allergens => ({
  ...noAllergens,
  ...overrides,
});

export const menu: MenuCategory[] = [
  {
    category: "BURGERLER",
    items: [
      {
        name: "HAMBURGER",
        description:
          "130gr Köfte, Marul, Domates, Alman Turşusu, Burger Sos, Patates Kızartması, Dip Sos",
        price: 360,
        allergens: a({
          gluten: true,
          susam: true,
          yumurta: true,
          hardal: true,
        }),
      },
      {
        name: "CHEESEBURGER",
        description:
          "130gr Köfte, Marul, Domates, Alman Turşusu, Burger Sos, Cheddar, Patates Kızartması, Dip Sos",
        price: 370,
        allergens: a({
          gluten: true,
          susam: true,
          yumurta: true,
          hardal: true,
          sut: true,
          soya: true,
        }),
      },
      {
        name: "SUPERBURGER",
        description:
          "130gr Köfte, Marul, Domates, Alman Turşusu, Karamelize Soğan, Karamelize Mantar, Burger Sos, Cheddar, Patates Kızartması, Dip Sos",
        price: 380,
        allergens: a({
          gluten: true,
          susam: true,
          yumurta: true,
          hardal: true,
          sut: true,
          soya: true,
        }),
      },
      {
        name: "NEW MEXICO BURGER",
        description:
          "130gr Köfte, Köz Kapya Sos, Jalapeño, Marul, Domates, Acı Mayonez, Patates Kızartması, Dip Sos",
        price: 390,
        allergens: a({ gluten: true, susam: true, yumurta: true }),
      },
      {
        name: "HAWAII BURGER",
        description:
          "130gr Köfte, Marul, Alman Turşusu, Köz Soğan, Ananas, Cheddar, Mayonez, Teriyaki Sos, Patates Kızartması, Dip Sos",
        price: 400,
        allergens: a({
          gluten: true,
          susam: true,
          yumurta: true,
          sut: true,
          soya: true,
        }),
      },
      {
        name: "DANA FÜME BURGER",
        description:
          "130gr Köfte, Marul, Domates, Alman Turşusu, Dana Füme Eti, Cheddar, Burger Sos, Patates Kızartması, Dip Sos",
        price: 410,
        allergens: a({
          gluten: true,
          susam: true,
          yumurta: true,
          hardal: true,
          sut: true,
          soya: true,
        }),
      },
      {
        name: "FANTAZİ BURGER",
        description:
          "130gr Köfte, Uzun Pişmiş Dana Eti, Peynir Sos, Roka, Patates Kızartması, Dip Sos",
        price: 500,
        allergens: a({ gluten: true, susam: true, yumurta: true, sut: true }),
      },
    ],
    extras: [
      { name: "EKSTRA KÖFTE", price: 160 },
      { name: "DANA FÜME", price: 40 },
      { name: "MANTAR", price: 30 },
      { name: "SOĞAN", price: 30 },
      { name: "ANANAS", price: 30 },
      { name: "YUMURTA", price: 30 },
      { name: "SOĞAN TURŞUSU", price: 30 },
      { name: "JALAPEÑO", price: 30 },
      { name: "CHEDDAR", price: 20 },
    ],
  },
  {
    category: "TAVUK BURGERLER",
    items: [
      {
        name: "CHEESE CHICKEN",
        description:
          "Izgara Fileto Tavuk, Cheddar, Marul, Domates, Alman Turşusu, Burger Sos, Patates Kızartması, Dip Sos",
        price: 260,
        allergens: a({ gluten: true, susam: true, yumurta: true, sut: true }),
      },
      {
        name: "NEW MEXICO CHICKEN",
        description:
          "Izgara Fileto Tavuk, Köz Kapya Sos, Jalapeño, Marul, Domates, Acı Mayonez, Patates Kızartması, Dip Sos",
        price: 280,
        allergens: a({ gluten: true, susam: true, yumurta: true }),
      },
      {
        name: "SUPER CHICKEN",
        description:
          "Izgara Fileto Tavuk, Domates, Marul, Alman Turşusu, Karamelize Soğan, Karamelize Mantar, Cheddar, Burger Sos, Patates Kızartması, Dip Sos",
        price: 280,
        allergens: a({ gluten: true, susam: true, yumurta: true, sut: true }),
      },
      {
        name: "CHICKEN HAWAII",
        description:
          "Izgara Fileto Tavuk, Marul, Alman Turşusu, Köz Soğan, Ananas, Cheddar, Mayonez, Teriyaki Sos, Patates Kızartması, Dip Sos",
        price: 300,
        allergens: a({
          gluten: true,
          susam: true,
          yumurta: true,
          sut: true,
          soya: true,
        }),
      },
      {
        name: "CRISPY CHICKEN",
        description:
          "Kızarmış Tavuk, Alman Turşusu, Coleslaw, Ballı Hardal, Cheddar, Patates Kızartması, Dip Sos",
        price: 310,
        allergens: a({ gluten: true, susam: true, yumurta: true, sut: true }),
      },
    ],
    extras: [
      { name: "IZGARA TAVUK", price: 160 },
      { name: "DANA FÜME", price: 40 },
      { name: "MANTAR", price: 30 },
      { name: "SOĞAN", price: 30 },
      { name: "ANANAS", price: 30 },
      { name: "SOĞAN TURŞUSU", price: 30 },
      { name: "JALAPEÑO", price: 30 },
      { name: "CHEDDAR", price: 20 },
    ],
    icon: "burger"
  },
  {
    category: "SANDVİÇ",
    items: [
      {
        name: "HİNDİ FÜME SANDVİÇ",
        description:
          "Hindi Füme, Marul, Domates, Turşu, Kaşar Peyniri, Ranch, Patates Kızartması, Dip Sos",
        price: 230,
        allergens: a({ gluten: true, susam: true, yumurta: true, sut: true }),
      },
      {
        name: "TON BALIKLI SANDVİÇ",
        description:
          "Ton Balığı, Mısır, Turşu, Marul, Soğan Turşusu, Özel Sos, Patates Kızartması, Dip Sos",
        price: 280,
        allergens: a({ gluten: true, susam: true, yumurta: true, balik: true }),
      },
      {
        name: "PESTO TAVUK SANDVİÇ",
        description:
          "Izgara Fileto Tavuk, Marul, Domates, Turşu, Kaşar Peyniri, Pesto, Sriracha, Patates Kızartması, Dip Sos",
        price: 280,
        allergens: a({
          gluten: true,
          susam: true,
          yumurta: true,
          sut: true,
          kuruyemis: true,
          yerfistigi: true,
        }),
      },
      {
        name: "DANA FÜME SANDVİÇ",
        description:
          "Dana Füme, Marul, Domates, Turşu, Kaşar Peyniri, Ranch, Patates Kızartması, Dip Sos",
        price: 390,
        allergens: a({ gluten: true, susam: true, yumurta: true, sut: true }),
      },
    ],
    icon: "loaf"
  },
  {
    category: "SALATA",
    items: [
      {
        name: "TAVUK SALATA",
        description:
          "Mevsim Yeşillikleri, Siyah Zeytin, Mısır, Salatalık, Çeri Domates, Havuç, Kruton, Sezar Sos, Izgara Tavuk Fileto",
        price: 280,
        allergens: a({ gluten: true, yumurta: true, sut: true }),
      },
      {
        name: "SEZAR SALATA",
        description: "Izgara Fileto Tavuk, Göbek Marul, Kruton, Sezar Sos",
        price: 280,
        allergens: a({ gluten: true, yumurta: true, sut: true }),
      },
      {
        name: "TON BALIKLI SALATA",
        description:
          "Mevsim Yeşillikleri, Siyah Zeytin, Mısır, Salatalık, Çeri Domates, Havuç, Kruton, Salata Sos, Ton Balığı",
        price: 280,
        allergens: a({ gluten: true, balik: true }),
      },
      {
        name: "PANCAR SALATA",
        description:
          "Fırınlanmış Pancar, Portakal, Mevsim Yeşillikleri, Karamelize Ceviz, Tahin",
        price: 300,
        allergens: a({ yemis: true, susam: true }),
      },
    ],
    icon: "leaf"
  },
  {
    category: "MAKARNA",
    items: [
      {
        name: "PENNE NAPOLITEN",
        description: "Napoliten Sos, Tulum Peyniri, Çeri Domates",
        price: 270,
        allergens: a({ gluten: true, sut: true }),
      },
      {
        name: "PENNE ARABIATTA",
        description:
          "Arabiatta Sos, Siyah Zeytin, Jalapeño, Çeri Domates, Tulum Peyniri",
        price: 270,
        allergens: a({ gluten: true, sut: true }),
      },
      {
        name: "PENNE ALFREDO",
        description: "120gr Kuşbaşı Tavuk, Krema, Kültür Mantarı, Tulum Peyniri",
        price: 320,
        allergens: a({ gluten: true, sut: true }),
      },
      {
        name: "PENNE TUNA",
        description: "Ton Balığı, Krema, Mısır, Tulum Peyniri",
        price: 320,
        allergens: a({ gluten: true, sut: true, balik: true }),
      },
      {
        name: "PENNE BOLOGNESE",
        description: "Ev Yapımı Ragu, Tulum Peyniri",
        price: 360,
        allergens: a({ gluten: true, kereviz: true, sut: true }),
      },
    ],
    icon: "pan"
  },
  {
    category: "TAVALAR VE WRAPLER",
    items: [
      {
        name: "TAVUK WRAP",
        description:
          "120gr Kuşbaşı Tavuk, Krema, Renkli Biberler, Domates, Kaşar Peyniri, Patates Kızartması, Dip Sos",
        price: 310,
        allergens: a({ gluten: true, sut: true }),
      },
      {
        name: "IZGARA TAVUK",
        description: "200gr Izgara Tavuk Fileto, Patates Kızartması, Salata",
        price: 310,
        allergens: noAllergens,
      },
      {
        name: "KREMALI MANTARLI TAVUK",
        description:
          "200gr Kuşbaşı Tavuk, Mantar, Krema, Patates Kızartması, Salata",
        price: 340,
        allergens: a({ sut: true }),
      },
      {
        name: "KÖRİ SOSLU TAVUK",
        description:
          "200gr Kuşbaşı Tavuk, Mantar, Renkli Biberler, Krema, Köri, Patates Kızartması, Salata",
        price: 340,
        allergens: a({ sut: true }),
      },
      {
        name: "SOYA SOSLU TAVUK",
        description:
          "200gr Kuşbaşı Tavuk, Mantar, Renkli Biberler, Soya Sosu, Patates Kızartması, Salata",
        price: 340,
        allergens: a({ soya: true, gluten: true }),
      },
      {
        name: "MEXICO TAVUK",
        description:
          "200gr Kuşbaşı Tavuk, Jalapeño, Siyah Zeytin, Mantar, Domates Sos, Patates Kızartması, Salata",
        price: 340,
        allergens: noAllergens,
      },
    ],
    icon: "mustache"
  },
  {
    category: "TOSTLAR",
    items: [
      {
        name: "DOMATESLİ KAŞARLI TOST",
        description: "Domates, Kaşar Peyniri, Kekik, Patates Kızartması, Dip Sos",
        price: 250,
        allergens: a({ gluten: true, sut: true }),
      },
      {
        name: "PEYNİR SEVEN TOST",
        description:
          "Cheddar, Ezine Peyniri, Kaşar Peyniri, Kızarmış Kabak, Domates Kurusu, Patates Kızartması, Dip Sos",
        price: 270,
        allergens: a({ gluten: true, sut: true }),
      },
      {
        name: "KARIŞIK TOST",
        description:
          "Dana Sucuk, Kaşar Peyniri, Salça, Patates Kızartması, Dip Sos",
        price: 300,
        allergens: a({ gluten: true, sut: true }),
      },
      {
        name: "KAVURMALI TOST",
        description:
          "Kavurma, Renkli Biberler, Salça, Kaşar Peyniri, Patates Kızartması, Dip Sos",
        price: 390,
        allergens: a({ gluten: true, sut: true }),
      },
    ],
    icon: "bread"
  },
  {
    category: "SUSHI",
    items: [
      {
        name: "CALIFORNIA ROLL",
        description: "Pirinç, Nori, Yengeç Surimi, Avokado, Salatalık ve Susam",
        price: 330,
        allergens: a({ balik: true, kabuklu: true, susam: true }),
      },
      {
        name: "ALASKA ROLL",
        description: "Pirinç, Nori, Avokado, Somon ve Salatalık",
        price: 330,
        allergens: a({ balik: true }),
      },
      {
        name: "SPICY MAGURO ROLL",
        description:
          "Pirinç, Nori, Salatalık, Avokado, Krem Peynir, Ton Balığı ve Acı Sos",
        price: 330,
        allergens: a({ balik: true, sut: true }),
      },
      {
        name: "KAPPA ROLL",
        description: "Pirinç, Nori ve Salatalık",
        price: 280,
        allergens: noAllergens,
      },
      {
        name: "HOSOMAKI ROLL",
        description:
          "Pirinç, Nori. Yengeç Surimi, Somon, Havuç, Avokado Dolgularından Birini İçerir",
        price: 280,
        allergens: a({ balik: true, kabuklu: true }),
      },
      {
        name: "NEGITOROMAKI ROLL",
        description: "Pirinç, Nori, Taze Soğan ve Ton Balığı",
        price: 280,
        allergens: a({ balik: true }),
      },
      {
        name: "AVOKADO ROLL",
        description: "Pirinç, Nori, Avokado",
        price: 300,
        allergens: noAllergens,
      },
      {
        name: "AVOKADO SAKE ROLL",
        description: "Pirinç, Nori, Avokado ve Somon",
        price: 300,
        allergens: a({ balik: true }),
      },
      {
        name: "PHILADELPHIA ROLL",
        description:
          "Somon, Salatalık, Krem Peynir, Susam, Pirinç, Nori, Avokado",
        price: 330,
        allergens: a({ balik: true, sut: true, susam: true }),
      },
      {
        name: "VEGAN ROLL",
        description: "Pirinç, Nori, Avokado, Salatalık, Kapya Biber, Havuç",
        price: 300,
        allergens: noAllergens,
      },
    ],
    icon: "seaweed"
  },
  {
    category: "APERATİFLER",
    items: [
      {
        name: "PATATES KIZARTMASI",
        description: "",
        price: 160,
        allergens: noAllergens,
      },
      {
        name: "SİGARA BÖREĞİ TABAĞI",
        description: "Patates Kızartması, 6 Adet Sigara Böreği, Dip Sos",
        price: 200,
        allergens: a({ gluten: true, sut: true }),
      },
    ],
    icon: "fries"
  },
  {
    category: "TATLILAR",
    items: [
      {
        name: "CHURROS",
        description: "Churros, Çikolata Sos, Tarçın, Şeker",
        price: 250,
        allergens: a({ gluten: true, sut: true }),
      },
    ],
    icon: "cream"
  },
  {
    category: "TAZE MEYVE SULARI",
    items: [
      {
        name: "PORTAKAL SUYU",
        description: "Taze Sıkılmış Portakal Suyu",
        price: 150,
        allergens: noAllergens,
      },
    ],
    icon: "cocktail"
  },
  {
    category: "SICAK İÇECEKLER",
    items: [
      {
        name: "CAFFE AMERICANO",
        description: "",
        price: 150,
        allergens: noAllergens,
      },
      {
        name: "DOUBLE CAFFE AMERICANO",
        description: "",
        price: 190,
        allergens: noAllergens,
      },
      {
        name: "ESPRESSO",
        description: "",
        price: 110,
        allergens: noAllergens,
      },
      {
        name: "DOUBLE ESPRESSO",
        description: "",
        price: 180,
        allergens: noAllergens,
      },
      {
        name: "CAPPUCCINO",
        description: "",
        price: 200,
        allergens: a({ sut: true }),
      },
      {
        name: "CAFFE LATTE",
        description: "",
        price: 200,
        allergens: a({ sut: true }),
      },
      {
        name: "CAFFE MOCHA",
        description: "Sütlü Çikolata veya Beyaz Çikolata",
        price: 220,
        allergens: a({ sut: true }),
      },
      {
        name: "MACCHIATO",
        description: "",
        price: 200,
        allergens: a({ sut: true }),
      },
      {
        name: "ÇAY",
        description: "",
        price: 40,
        allergens: noAllergens,
      },
      {
        name: "FİNCAN ÇAY",
        description: "",
        price: 60,
        allergens: noAllergens,
      },
      {
        name: "ORALET",
        description:
          "Portakal, Kivi, Kuşburnu, Karadut, Muz, Elma, Çilek, Mentol",
        price: 35,
        allergens: noAllergens,
        disabled: true,
      },
      {
        name: "BİTKİ ÇAYLARI",
        description: "Ihlamur, Adaçayı, Kış Çayı, Kekik, Nane-Limon, Yeşil Çay",
        price: 100,
        allergens: noAllergens,
      },
      {
        name: "TÜRK KAHVESİ",
        description: "",
        price: 90,
        allergens: noAllergens,
      },
      {
        name: "AROMALI TÜRK KAHVESİ",
        description:
          "Dibek Kahvesi, Damla Sakızlı Türk Kahvesi, Menengiç Kahvesi",
        price: 100,
        allergens: noAllergens,
        disabled: true,
      },
      {
        name: "DOUBLE TÜRK KAHVESİ",
        description: "",
        price: 150,
        allergens: noAllergens,
      },
      {
        name: "SICAK ÇİKOLATA",
        description: "",
        price: 200,
        allergens: a({ sut: true }),
      },
      {
        name: "SAHLEP",
        description: "",
        price: 220,
        allergens: a({ sut: true }),
      },
    ],
    icon: "cup"
  },
  {
    category: "SOĞUK İÇECEKLER",
    items: [
      {
        name: "ŞİŞE/KUTU İÇECEKLER",
        description: "Coca-Cola, Sprite, Fanta, Ice-Tea, Meyve Suyu",
        price: 80,
        allergens: noAllergens,
      },
      {
        name: "SADE SODA",
        description: "",
        price: 40,
        allergens: noAllergens,
      },
      {
        name: "MEYVELİ SODA",
        description:
          "Limon, Elma, Ananas, Kivi, Çilek ve Karpuz-Çilek Seçenekleriyle",
        price: 50,
        allergens: noAllergens,
      },
      {
        name: "AYRAN",
        description: "",
        price: 60,
        allergens: a({ sut: true }),
      },
      {
        name: "SU",
        description: "",
        price: 15,
        allergens: noAllergens,
      },
      {
        name: "CHURCHILL",
        description: "Sade Soda, Limon, Tuz",
        price: 100,
        allergens: noAllergens,
      },
      {
        name: "ICED CAFFE AMERICANO",
        description: "Double Shot Espresso İçerir",
        price: 220,
        allergens: noAllergens,
      },
      {
        name: "ICED CAFFE LATTE",
        description: "Double Shot Espresso İçerir",
        price: 240,
        allergens: a({ sut: true }),
      },
      {
        name: "ICED CAFFE MOCHA",
        description:
          "Sütlü Çikolata veya Beyaz Çikolata, Double Shot Espresso İçerir",
        price: 260,
        allergens: a({ sut: true }),
      },
      {
        name: "FRAPPE",
        description:
          "Granül Kahve, Buz, Süt ve Süt Köpüğü, İsteğe Göre Karamel ya da Vanilya Şurubu",
        price: 200,
        allergens: a({ sut: true }),
      },
      {
        name: "FROZEN",
        description: "",
        price: 220,
        allergens: noAllergens,
      },
      {
        name: "MILKSHAKE",
        description: "",
        price: 220,
        allergens: a({ sut: true }),
      },
    ],
    icon: "cocktail"
  },
  {
    category: "YAZ İÇECEKLERİ",
    items: [
      {
        name: "KARPUZLU LİMONATA",
        description: "",
        price: 160,
        allergens: noAllergens,
      },
      {
        name: "COOL LIME",
        description: "",
        price: 160,
        allergens: noAllergens,
      },
      {
        name: "HIBISCUS TEA",
        description: "",
        price: 160,
        allergens: noAllergens,
      },
      {
        name: "ICE CHOCOLATE",
        description: "",
        price: 180,
        allergens: a({ sut: true }),
      },
      {
        name: "ICE CHOCOLATE CARAMEL",
        description: "",
        price: 180,
        allergens: a({ sut: true }),
      },
      {
        name: "GAGA DETOX",
        description: "",
        price: 160,
        allergens: noAllergens,
      },
    ],
    icon: "cocktail"
  },
];

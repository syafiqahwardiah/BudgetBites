const vendorsData = [
  {
    "name": "PAP Cafeteria – Lot 1",
    "location": "PAP Cafeteria, Lot 1",
    "image": "images/locations/pap-lot-1.png",
    "map": "https://maps.app.goo.gl/8hugZsydi7n6qbAu6"
  },
  {
    "name": "PAP Cafeteria – Lot 2",
    "location": "PAP Cafeteria, Lot 2",
    "image": "images/locations/pap-lot-2.png",
    "map": "https://maps.app.goo.gl/8hugZsydi7n6qbAu6"
  },
  {
    "name": "Cafe FKOM",
    "location": "Fakulti Komputeran",
    "image": "images/locations/cafe-fkom.png",
    "map": "https://maps.app.goo.gl/66M8kpGuBivfbXLD6"
  },
  {
    "name": "Cafe FTKEE",
    "location": "Fakulti Teknologi Kejuruteraan Elektrik dan Elektronik",
    "image": "images/locations/cafe-ftkee.png",
    "map": "https://maps.app.goo.gl/orYqsAfJNzozHdsw5"
  },
  {
    "name": "Cafe FTKPM",
    "location": "Fakulti Teknologi Kejuruteraan Pembuatan",
    "image": "images/locations/cafe-ftkpm.png",
    "map": "https://maps.app.goo.gl/RzNyYRqcB3FXnZyv5"
  },
  {
    "name": "He & She Cafe",
    "location": "PAP Level 1",
    "image": "images/locations/he-and-she.png",
    "map": "https://maps.app.goo.gl/B3SKMeMfCfCf6GMd6"
  },
  {
    "name": "Budak Flat Cafe & Co",
    "location": "UMPSA Library",
    "image": "images/locations/budak-flat.png",
    "map": "https://maps.app.goo.gl/7cnB16kZFDuMWqFa6"
  }
];
const defaultMeals = [
  {
    "id": 100,
    "name": "Nasi Berlauk",
    "price": 1.5,
    "category": "Rice",
    "vendor": "PAP Cafeteria – Lot 1",
    "location": "PAP Cafeteria, Lot 1",
    "description": "Nasi putih included; choose your lauk.",
    "image": "images/nasi-berlauk.jpg",
    "available": true,
    "groups": [
      {
        "name": "Lauk",
        "multi": true,
        "options": [
          {
            "name": "Ayam Goreng Berempah",
            "price": 4,
            "available": true
          },
          {
            "name": "Ayam Masak Kicap",
            "price": 4,
            "available": true
          },
          {
            "name": "Ayam Masak Merah",
            "price": 4,
            "available": true
          },
          {
            "name": "Ikan Kembung Goreng",
            "price": 3.5,
            "available": true
          },
          {
            "name": "Ikan Patin Tempoyak",
            "price": 6,
            "available": true
          },
          {
            "name": "Daging Masak Hitam",
            "price": 5,
            "available": true
          },
          {
            "name": "Telur Dadar",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Telur Masak Sambal",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Kangkung Belacan",
            "price": 1,
            "available": true
          },
          {
            "name": "Kobis Goreng",
            "price": 1,
            "available": true
          },
          {
            "name": "Sayur Campur",
            "price": 1,
            "available": true
          },
          {
            "name": "Tauhu Goreng",
            "price": 1,
            "available": true
          },
          {
            "name": "Tempe Goreng",
            "price": 1,
            "available": true
          },
          {
            "name": "Sambal Belacan",
            "price": 0.5,
            "available": true
          },
          {
            "name": "Kuah Kari",
            "price": 0,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 101,
    "name": "Nasi Bujang",
    "price": 3.5,
    "category": "Rice",
    "vendor": "PAP Cafeteria – Lot 1",
    "location": "PAP Cafeteria, Lot 1",
    "description": "Nasi Bujang — prepared by PAP Cafeteria – Lot 1.",
    "image": "images/nasi-bujang.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 102,
    "name": "Nasi Ayam",
    "price": 7.5,
    "category": "Rice",
    "vendor": "PAP Cafeteria – Lot 1",
    "location": "PAP Cafeteria, Lot 1",
    "description": "Nasi Ayam — prepared by PAP Cafeteria – Lot 1.",
    "image": "images/nasi-ayam.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 103,
    "name": "Nasi Lemak",
    "price": 4,
    "category": "Rice",
    "vendor": "PAP Cafeteria – Lot 1",
    "location": "PAP Cafeteria, Lot 1",
    "description": "Nasi Lemak — prepared by PAP Cafeteria – Lot 1.",
    "image": "images/nasi-lemak.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 104,
    "name": "Nasi Kukus",
    "price": 7,
    "category": "Rice",
    "vendor": "PAP Cafeteria – Lot 1",
    "location": "PAP Cafeteria, Lot 1",
    "description": "Nasi Kukus — prepared by PAP Cafeteria – Lot 1.",
    "image": "images/nasi-kukus.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 105,
    "name": "Maggi Goreng",
    "price": 5,
    "category": "Noodles",
    "vendor": "PAP Cafeteria – Lot 1",
    "location": "PAP Cafeteria, Lot 1",
    "description": "Maggi Goreng — prepared by PAP Cafeteria – Lot 1.",
    "image": "images/maggi-goreng.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 106,
    "name": "Nasi Goreng",
    "price": 0,
    "category": "Rice",
    "vendor": "PAP Cafeteria – Lot 1",
    "location": "PAP Cafeteria, Lot 1",
    "description": "Nasi Goreng — prepared by PAP Cafeteria – Lot 1.",
    "image": "images/nasi-goreng.jpg",
    "available": true,
    "groups": [
      {
        "name": "Variation",
        "multi": false,
        "options": [
          {
            "name": "Biasa",
            "price": 5,
            "available": true
          },
          {
            "name": "Kampung",
            "price": 6,
            "available": true
          },
          {
            "name": "Cina",
            "price": 5.5,
            "available": true
          },
          {
            "name": "Pattaya",
            "price": 7,
            "available": true
          },
          {
            "name": "Ayam",
            "price": 7,
            "available": true
          },
          {
            "name": "Ayam Kunyit",
            "price": 7.5,
            "available": true
          },
          {
            "name": "Paprik",
            "price": 7.5,
            "available": true
          },
          {
            "name": "Tomyam",
            "price": 6.5,
            "available": true
          },
          {
            "name": "USA",
            "price": 8,
            "available": true
          },
          {
            "name": "Seafood",
            "price": 8,
            "available": true
          },
          {
            "name": "Cili Padi",
            "price": 6,
            "available": true
          },
          {
            "name": "Ikan Masin",
            "price": 6,
            "available": true
          }
        ]
      },
      {
        "name": "Add-ons",
        "multi": true,
        "options": [
          {
            "name": "Telur Mata",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Telur Dadar",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Extra Ayam",
            "price": 3,
            "available": true
          },
          {
            "name": "Extra Daging",
            "price": 4,
            "available": true
          },
          {
            "name": "Extra Seafood",
            "price": 4,
            "available": true
          },
          {
            "name": "Extra Sayur",
            "price": 1,
            "available": true
          },
          {
            "name": "Extra Portion",
            "price": 2,
            "available": true
          },
          {
            "name": "Extra Pedas",
            "price": 0,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 107,
    "name": "Mee Goreng",
    "price": 0,
    "category": "Noodles",
    "vendor": "PAP Cafeteria – Lot 1",
    "location": "PAP Cafeteria, Lot 1",
    "description": "Mee Goreng — prepared by PAP Cafeteria – Lot 1.",
    "image": "images/mee-goreng.jpg",
    "available": true,
    "groups": [
      {
        "name": "Variation",
        "multi": false,
        "options": [
          {
            "name": "Biasa",
            "price": 5,
            "available": true
          },
          {
            "name": "Kampung",
            "price": 6,
            "available": true
          },
          {
            "name": "Ayam",
            "price": 6.5,
            "available": true
          },
          {
            "name": "Daging",
            "price": 7.5,
            "available": true
          },
          {
            "name": "Seafood",
            "price": 8,
            "available": true
          },
          {
            "name": "Tomyam",
            "price": 6.5,
            "available": true
          },
          {
            "name": "Mamak",
            "price": 6,
            "available": true
          },
          {
            "name": "Cili Padi",
            "price": 6,
            "available": true
          }
        ]
      },
      {
        "name": "Add-ons",
        "multi": true,
        "options": [
          {
            "name": "Telur Mata",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Telur Dadar",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Extra Ayam",
            "price": 3,
            "available": true
          },
          {
            "name": "Extra Daging",
            "price": 4,
            "available": true
          },
          {
            "name": "Extra Seafood",
            "price": 4,
            "available": true
          },
          {
            "name": "Extra Sayur",
            "price": 1,
            "available": true
          },
          {
            "name": "Extra Portion",
            "price": 2,
            "available": true
          },
          {
            "name": "Extra Pedas",
            "price": 0,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 108,
    "name": "Roti Canai",
    "price": 0,
    "category": "Roti",
    "vendor": "PAP Cafeteria – Lot 1",
    "location": "PAP Cafeteria, Lot 1",
    "description": "Roti Canai — prepared by PAP Cafeteria – Lot 1.",
    "image": "images/roti-canai.jpg",
    "available": true,
    "groups": [
      {
        "name": "Variation",
        "multi": false,
        "options": [
          {
            "name": "Kosong",
            "price": 2,
            "available": true
          },
          {
            "name": "Telur",
            "price": 3.5,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 109,
    "name": "Nasi Berlauk",
    "price": 1.5,
    "category": "Rice",
    "vendor": "PAP Cafeteria – Lot 2",
    "location": "PAP Cafeteria, Lot 2",
    "description": "Nasi putih included; choose your lauk.",
    "image": "images/nasi-berlauk.jpg",
    "available": true,
    "groups": [
      {
        "name": "Lauk",
        "multi": true,
        "options": [
          {
            "name": "Ayam Goreng Berempah",
            "price": 4,
            "available": true
          },
          {
            "name": "Ayam Masak Kicap",
            "price": 4,
            "available": true
          },
          {
            "name": "Ayam Masak Merah",
            "price": 4,
            "available": true
          },
          {
            "name": "Ikan Kembung Goreng",
            "price": 3.5,
            "available": true
          },
          {
            "name": "Ikan Patin Tempoyak",
            "price": 6,
            "available": true
          },
          {
            "name": "Daging Masak Hitam",
            "price": 5,
            "available": true
          },
          {
            "name": "Telur Dadar",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Telur Masak Sambal",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Kangkung Belacan",
            "price": 1,
            "available": true
          },
          {
            "name": "Kobis Goreng",
            "price": 1,
            "available": true
          },
          {
            "name": "Sayur Campur",
            "price": 1,
            "available": true
          },
          {
            "name": "Tauhu Goreng",
            "price": 1,
            "available": true
          },
          {
            "name": "Tempe Goreng",
            "price": 1,
            "available": true
          },
          {
            "name": "Sambal Belacan",
            "price": 0.5,
            "available": true
          },
          {
            "name": "Kuah Kari",
            "price": 0,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 110,
    "name": "Nasi Bujang",
    "price": 3.5,
    "category": "Rice",
    "vendor": "PAP Cafeteria – Lot 2",
    "location": "PAP Cafeteria, Lot 2",
    "description": "Nasi Bujang — prepared by PAP Cafeteria – Lot 2.",
    "image": "images/nasi-bujang.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 111,
    "name": "Nasi Ayam",
    "price": 7.5,
    "category": "Rice",
    "vendor": "PAP Cafeteria – Lot 2",
    "location": "PAP Cafeteria, Lot 2",
    "description": "Nasi Ayam — prepared by PAP Cafeteria – Lot 2.",
    "image": "images/nasi-ayam.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 112,
    "name": "Nasi Lemak",
    "price": 4,
    "category": "Rice",
    "vendor": "PAP Cafeteria – Lot 2",
    "location": "PAP Cafeteria, Lot 2",
    "description": "Nasi Lemak — prepared by PAP Cafeteria – Lot 2.",
    "image": "images/nasi-lemak.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 113,
    "name": "Nasi Kukus",
    "price": 7,
    "category": "Rice",
    "vendor": "PAP Cafeteria – Lot 2",
    "location": "PAP Cafeteria, Lot 2",
    "description": "Nasi Kukus — prepared by PAP Cafeteria – Lot 2.",
    "image": "images/nasi-kukus.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 114,
    "name": "Maggi Goreng",
    "price": 5,
    "category": "Noodles",
    "vendor": "PAP Cafeteria – Lot 2",
    "location": "PAP Cafeteria, Lot 2",
    "description": "Maggi Goreng — prepared by PAP Cafeteria – Lot 2.",
    "image": "images/maggi-goreng.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 115,
    "name": "Nasi Goreng",
    "price": 0,
    "category": "Rice",
    "vendor": "PAP Cafeteria – Lot 2",
    "location": "PAP Cafeteria, Lot 2",
    "description": "Nasi Goreng — prepared by PAP Cafeteria – Lot 2.",
    "image": "images/nasi-goreng.jpg",
    "available": true,
    "groups": [
      {
        "name": "Variation",
        "multi": false,
        "options": [
          {
            "name": "Biasa",
            "price": 5,
            "available": true
          },
          {
            "name": "Kampung",
            "price": 6,
            "available": true
          },
          {
            "name": "Cina",
            "price": 5.5,
            "available": true
          },
          {
            "name": "Pattaya",
            "price": 7,
            "available": true
          },
          {
            "name": "Ayam",
            "price": 7,
            "available": true
          },
          {
            "name": "Ayam Kunyit",
            "price": 7.5,
            "available": true
          },
          {
            "name": "Paprik",
            "price": 7.5,
            "available": true
          },
          {
            "name": "Tomyam",
            "price": 6.5,
            "available": true
          },
          {
            "name": "USA",
            "price": 8,
            "available": true
          },
          {
            "name": "Seafood",
            "price": 8,
            "available": true
          },
          {
            "name": "Cili Padi",
            "price": 6,
            "available": true
          },
          {
            "name": "Ikan Masin",
            "price": 6,
            "available": true
          }
        ]
      },
      {
        "name": "Add-ons",
        "multi": true,
        "options": [
          {
            "name": "Telur Mata",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Telur Dadar",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Extra Ayam",
            "price": 3,
            "available": true
          },
          {
            "name": "Extra Daging",
            "price": 4,
            "available": true
          },
          {
            "name": "Extra Seafood",
            "price": 4,
            "available": true
          },
          {
            "name": "Extra Sayur",
            "price": 1,
            "available": true
          },
          {
            "name": "Extra Portion",
            "price": 2,
            "available": true
          },
          {
            "name": "Extra Pedas",
            "price": 0,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 116,
    "name": "Mee Goreng",
    "price": 0,
    "category": "Noodles",
    "vendor": "PAP Cafeteria – Lot 2",
    "location": "PAP Cafeteria, Lot 2",
    "description": "Mee Goreng — prepared by PAP Cafeteria – Lot 2.",
    "image": "images/mee-goreng.jpg",
    "available": true,
    "groups": [
      {
        "name": "Variation",
        "multi": false,
        "options": [
          {
            "name": "Biasa",
            "price": 5,
            "available": true
          },
          {
            "name": "Kampung",
            "price": 6,
            "available": true
          },
          {
            "name": "Ayam",
            "price": 6.5,
            "available": true
          },
          {
            "name": "Daging",
            "price": 7.5,
            "available": true
          },
          {
            "name": "Seafood",
            "price": 8,
            "available": true
          },
          {
            "name": "Tomyam",
            "price": 6.5,
            "available": true
          },
          {
            "name": "Mamak",
            "price": 6,
            "available": true
          },
          {
            "name": "Cili Padi",
            "price": 6,
            "available": true
          }
        ]
      },
      {
        "name": "Add-ons",
        "multi": true,
        "options": [
          {
            "name": "Telur Mata",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Telur Dadar",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Extra Ayam",
            "price": 3,
            "available": true
          },
          {
            "name": "Extra Daging",
            "price": 4,
            "available": true
          },
          {
            "name": "Extra Seafood",
            "price": 4,
            "available": true
          },
          {
            "name": "Extra Sayur",
            "price": 1,
            "available": true
          },
          {
            "name": "Extra Portion",
            "price": 2,
            "available": true
          },
          {
            "name": "Extra Pedas",
            "price": 0,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 117,
    "name": "Roti Canai",
    "price": 0,
    "category": "Roti",
    "vendor": "PAP Cafeteria – Lot 2",
    "location": "PAP Cafeteria, Lot 2",
    "description": "Roti Canai — prepared by PAP Cafeteria – Lot 2.",
    "image": "images/roti-canai.jpg",
    "available": true,
    "groups": [
      {
        "name": "Variation",
        "multi": false,
        "options": [
          {
            "name": "Kosong",
            "price": 2,
            "available": true
          },
          {
            "name": "Telur",
            "price": 3.5,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 118,
    "name": "Nasi Berlauk",
    "price": 1.5,
    "category": "Rice",
    "vendor": "Cafe FKOM",
    "location": "Fakulti Komputeran",
    "description": "Nasi putih included; choose your lauk.",
    "image": "images/nasi-berlauk.jpg",
    "available": true,
    "groups": [
      {
        "name": "Lauk",
        "multi": true,
        "options": [
          {
            "name": "Ayam Goreng Berempah",
            "price": 4,
            "available": true
          },
          {
            "name": "Ayam Masak Kicap",
            "price": 4,
            "available": true
          },
          {
            "name": "Ayam Masak Merah",
            "price": 4,
            "available": true
          },
          {
            "name": "Ikan Kembung Goreng",
            "price": 3.5,
            "available": true
          },
          {
            "name": "Ikan Patin Tempoyak",
            "price": 6,
            "available": true
          },
          {
            "name": "Daging Masak Hitam",
            "price": 5,
            "available": true
          },
          {
            "name": "Telur Dadar",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Telur Masak Sambal",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Kangkung Belacan",
            "price": 1,
            "available": true
          },
          {
            "name": "Kobis Goreng",
            "price": 1,
            "available": true
          },
          {
            "name": "Sayur Campur",
            "price": 1,
            "available": true
          },
          {
            "name": "Tauhu Goreng",
            "price": 1,
            "available": true
          },
          {
            "name": "Tempe Goreng",
            "price": 1,
            "available": true
          },
          {
            "name": "Sambal Belacan",
            "price": 0.5,
            "available": true
          },
          {
            "name": "Kuah Kari",
            "price": 0,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 119,
    "name": "Bihun Goreng",
    "price": 4,
    "category": "Noodles",
    "vendor": "Cafe FKOM",
    "location": "Fakulti Komputeran",
    "description": "Bihun Goreng — prepared by Cafe FKOM.",
    "image": "images/bihun-goreng.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 120,
    "name": "Nasi Goreng",
    "price": 5,
    "category": "Rice",
    "vendor": "Cafe FKOM",
    "location": "Fakulti Komputeran",
    "description": "Nasi Goreng — prepared by Cafe FKOM.",
    "image": "images/nasi-goreng.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 121,
    "name": "Nasi Berlauk",
    "price": 1.5,
    "category": "Rice",
    "vendor": "Cafe FTKEE",
    "location": "Fakulti Teknologi Kejuruteraan Elektrik dan Elektronik",
    "description": "Nasi putih included; choose your lauk.",
    "image": "images/nasi-berlauk.jpg",
    "available": true,
    "groups": [
      {
        "name": "Lauk",
        "multi": true,
        "options": [
          {
            "name": "Ayam Goreng Berempah",
            "price": 4,
            "available": true
          },
          {
            "name": "Ayam Masak Kicap",
            "price": 4,
            "available": true
          },
          {
            "name": "Ayam Masak Merah",
            "price": 4,
            "available": true
          },
          {
            "name": "Ikan Kembung Goreng",
            "price": 3.5,
            "available": true
          },
          {
            "name": "Ikan Patin Tempoyak",
            "price": 6,
            "available": true
          },
          {
            "name": "Daging Masak Hitam",
            "price": 5,
            "available": true
          },
          {
            "name": "Telur Dadar",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Telur Masak Sambal",
            "price": 1.5,
            "available": true
          },
          {
            "name": "Kangkung Belacan",
            "price": 1,
            "available": true
          },
          {
            "name": "Kobis Goreng",
            "price": 1,
            "available": true
          },
          {
            "name": "Sayur Campur",
            "price": 1,
            "available": true
          },
          {
            "name": "Tauhu Goreng",
            "price": 1,
            "available": true
          },
          {
            "name": "Tempe Goreng",
            "price": 1,
            "available": true
          },
          {
            "name": "Sambal Belacan",
            "price": 0.5,
            "available": true
          },
          {
            "name": "Kuah Kari",
            "price": 0,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 122,
    "name": "Nasi Ayam",
    "price": 7.5,
    "category": "Rice",
    "vendor": "Cafe FTKEE",
    "location": "Fakulti Teknologi Kejuruteraan Elektrik dan Elektronik",
    "description": "Nasi Ayam — prepared by Cafe FTKEE.",
    "image": "images/nasi-ayam.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 123,
    "name": "Shawarma",
    "price": 0,
    "category": "Wraps",
    "vendor": "Cafe FTKPM",
    "location": "Fakulti Teknologi Kejuruteraan Pembuatan",
    "description": "Shawarma — prepared by Cafe FTKPM.",
    "image": "images/shawarma.jpg",
    "available": true,
    "groups": [
      {
        "name": "Filling",
        "multi": false,
        "options": [
          {
            "name": "Chicken",
            "price": 6,
            "available": true
          },
          {
            "name": "Beef",
            "price": 8,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 124,
    "name": "Espresso",
    "price": 0,
    "category": "Coffee",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Espresso — prepared by He & She Cafe.",
    "image": "images/espresso.webp",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 5.5,
            "available": true
          }
        ]
      },
      {
        "name": "Flavour add-on",
        "multi": true,
        "options": [
          {
            "name": "Caramel",
            "price": 1,
            "available": true
          },
          {
            "name": "Hazelnut",
            "price": 1,
            "available": true
          },
          {
            "name": "French Vanilla",
            "price": 1,
            "available": true
          },
          {
            "name": "Butterscotch",
            "price": 1,
            "available": true
          },
          {
            "name": "Popcorn",
            "price": 1,
            "available": true
          },
          {
            "name": "Mint",
            "price": 1,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 125,
    "name": "Americano",
    "price": 0,
    "category": "Coffee",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Americano — prepared by He & She Cafe.",
    "image": "images/americano.jpg",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 5.5,
            "available": true
          },
          {
            "name": "Cold",
            "price": 6.5,
            "available": true
          }
        ]
      },
      {
        "name": "Flavour add-on",
        "multi": true,
        "options": [
          {
            "name": "Caramel",
            "price": 1,
            "available": true
          },
          {
            "name": "Hazelnut",
            "price": 1,
            "available": true
          },
          {
            "name": "French Vanilla",
            "price": 1,
            "available": true
          },
          {
            "name": "Butterscotch",
            "price": 1,
            "available": true
          },
          {
            "name": "Popcorn",
            "price": 1,
            "available": true
          },
          {
            "name": "Mint",
            "price": 1,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 126,
    "name": "Caffe Latte",
    "price": 0,
    "category": "Coffee",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Caffe Latte — prepared by He & She Cafe.",
    "image": "images/caffe-latte.jpg",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 7.5,
            "available": true
          },
          {
            "name": "Cold",
            "price": 8.5,
            "available": true
          },
          {
            "name": "Blend",
            "price": 9,
            "available": true
          }
        ]
      },
      {
        "name": "Flavour add-on",
        "multi": true,
        "options": [
          {
            "name": "Caramel",
            "price": 1,
            "available": true
          },
          {
            "name": "Hazelnut",
            "price": 1,
            "available": true
          },
          {
            "name": "French Vanilla",
            "price": 1,
            "available": true
          },
          {
            "name": "Butterscotch",
            "price": 1,
            "available": true
          },
          {
            "name": "Popcorn",
            "price": 1,
            "available": true
          },
          {
            "name": "Mint",
            "price": 1,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 127,
    "name": "Cappuccino",
    "price": 0,
    "category": "Coffee",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Cappuccino — prepared by He & She Cafe.",
    "image": "images/cappuccino.jpg",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 7.5,
            "available": true
          },
          {
            "name": "Cold",
            "price": 8.5,
            "available": true
          },
          {
            "name": "Blend",
            "price": 9,
            "available": true
          }
        ]
      },
      {
        "name": "Flavour add-on",
        "multi": true,
        "options": [
          {
            "name": "Caramel",
            "price": 1,
            "available": true
          },
          {
            "name": "Hazelnut",
            "price": 1,
            "available": true
          },
          {
            "name": "French Vanilla",
            "price": 1,
            "available": true
          },
          {
            "name": "Butterscotch",
            "price": 1,
            "available": true
          },
          {
            "name": "Popcorn",
            "price": 1,
            "available": true
          },
          {
            "name": "Mint",
            "price": 1,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 128,
    "name": "Mocha",
    "price": 0,
    "category": "Coffee",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Mocha — prepared by He & She Cafe.",
    "image": "images/mocha.jpg",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 8.5,
            "available": true
          },
          {
            "name": "Cold",
            "price": 9.5,
            "available": true
          },
          {
            "name": "Blend",
            "price": 10,
            "available": true
          }
        ]
      },
      {
        "name": "Flavour add-on",
        "multi": true,
        "options": [
          {
            "name": "Caramel",
            "price": 1,
            "available": true
          },
          {
            "name": "Hazelnut",
            "price": 1,
            "available": true
          },
          {
            "name": "French Vanilla",
            "price": 1,
            "available": true
          },
          {
            "name": "Butterscotch",
            "price": 1,
            "available": true
          },
          {
            "name": "Popcorn",
            "price": 1,
            "available": true
          },
          {
            "name": "Mint",
            "price": 1,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 129,
    "name": "White Mocha",
    "price": 0,
    "category": "Coffee",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "White Mocha — prepared by He & She Cafe.",
    "image": "images/white-mocha.jpg",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 8.5,
            "available": true
          },
          {
            "name": "Cold",
            "price": 9.5,
            "available": true
          },
          {
            "name": "Blend",
            "price": 10,
            "available": true
          }
        ]
      },
      {
        "name": "Flavour add-on",
        "multi": true,
        "options": [
          {
            "name": "Caramel",
            "price": 1,
            "available": true
          },
          {
            "name": "Hazelnut",
            "price": 1,
            "available": true
          },
          {
            "name": "French Vanilla",
            "price": 1,
            "available": true
          },
          {
            "name": "Butterscotch",
            "price": 1,
            "available": true
          },
          {
            "name": "Popcorn",
            "price": 1,
            "available": true
          },
          {
            "name": "Mint",
            "price": 1,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 130,
    "name": "Caramel Macchiato",
    "price": 0,
    "category": "Coffee",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Caramel Macchiato — prepared by He & She Cafe.",
    "image": "images/caramel-macchiato.jpg",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 9,
            "available": true
          },
          {
            "name": "Cold",
            "price": 10,
            "available": true
          }
        ]
      },
      {
        "name": "Flavour add-on",
        "multi": true,
        "options": [
          {
            "name": "Caramel",
            "price": 1,
            "available": true
          },
          {
            "name": "Hazelnut",
            "price": 1,
            "available": true
          },
          {
            "name": "French Vanilla",
            "price": 1,
            "available": true
          },
          {
            "name": "Butterscotch",
            "price": 1,
            "available": true
          },
          {
            "name": "Popcorn",
            "price": 1,
            "available": true
          },
          {
            "name": "Mint",
            "price": 1,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 131,
    "name": "Belgian Chocolate",
    "price": 0,
    "category": "Beverages",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Belgian Chocolate — prepared by He & She Cafe.",
    "image": "images/belgian-chocolate.jpg",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 7,
            "available": true
          },
          {
            "name": "Cold",
            "price": 8,
            "available": true
          },
          {
            "name": "Blend",
            "price": 8.5,
            "available": true
          }
        ]
      },
      {
        "name": "Flavour add-on",
        "multi": true,
        "options": [
          {
            "name": "Caramel",
            "price": 1,
            "available": true
          },
          {
            "name": "Hazelnut",
            "price": 1,
            "available": true
          },
          {
            "name": "French Vanilla",
            "price": 1,
            "available": true
          },
          {
            "name": "Butterscotch",
            "price": 1,
            "available": true
          },
          {
            "name": "Popcorn",
            "price": 1,
            "available": true
          },
          {
            "name": "Mint",
            "price": 1,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 132,
    "name": "Vanilla",
    "price": 0,
    "category": "Beverages",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Vanilla — prepared by He & She Cafe.",
    "image": "images/vanilla.jpg",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 7,
            "available": true
          },
          {
            "name": "Cold",
            "price": 8,
            "available": true
          },
          {
            "name": "Blend",
            "price": 8.5,
            "available": true
          }
        ]
      },
      {
        "name": "Flavour add-on",
        "multi": true,
        "options": [
          {
            "name": "Caramel",
            "price": 1,
            "available": true
          },
          {
            "name": "Hazelnut",
            "price": 1,
            "available": true
          },
          {
            "name": "French Vanilla",
            "price": 1,
            "available": true
          },
          {
            "name": "Butterscotch",
            "price": 1,
            "available": true
          },
          {
            "name": "Popcorn",
            "price": 1,
            "available": true
          },
          {
            "name": "Mint",
            "price": 1,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 133,
    "name": "Matcha Green Tea",
    "price": 0,
    "category": "Beverages",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Matcha Green Tea — prepared by He & She Cafe.",
    "image": "images/matcha-green-tea.jpg",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 7,
            "available": true
          },
          {
            "name": "Cold",
            "price": 8,
            "available": true
          },
          {
            "name": "Blend",
            "price": 8.5,
            "available": true
          }
        ]
      },
      {
        "name": "Flavour add-on",
        "multi": true,
        "options": [
          {
            "name": "Caramel",
            "price": 1,
            "available": true
          },
          {
            "name": "Hazelnut",
            "price": 1,
            "available": true
          },
          {
            "name": "French Vanilla",
            "price": 1,
            "available": true
          },
          {
            "name": "Butterscotch",
            "price": 1,
            "available": true
          },
          {
            "name": "Popcorn",
            "price": 1,
            "available": true
          },
          {
            "name": "Mint",
            "price": 1,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 134,
    "name": "Purple Sweet Potato",
    "price": 0,
    "category": "Beverages",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Purple Sweet Potato — prepared by He & She Cafe.",
    "image": "images/purple-sweet-potato.jpg",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 7,
            "available": true
          },
          {
            "name": "Cold",
            "price": 8,
            "available": true
          },
          {
            "name": "Blend",
            "price": 8.5,
            "available": true
          }
        ]
      },
      {
        "name": "Flavour add-on",
        "multi": true,
        "options": [
          {
            "name": "Caramel",
            "price": 1,
            "available": true
          },
          {
            "name": "Hazelnut",
            "price": 1,
            "available": true
          },
          {
            "name": "French Vanilla",
            "price": 1,
            "available": true
          },
          {
            "name": "Butterscotch",
            "price": 1,
            "available": true
          },
          {
            "name": "Popcorn",
            "price": 1,
            "available": true
          },
          {
            "name": "Mint",
            "price": 1,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 135,
    "name": "Lemon Tea",
    "price": 0,
    "category": "Beverages",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Lemon Tea — prepared by He & She Cafe.",
    "image": "images/lemon-tea.jpg",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 6,
            "available": true
          },
          {
            "name": "Cold",
            "price": 6.5,
            "available": true
          }
        ]
      },
      {
        "name": "Flavour add-on",
        "multi": true,
        "options": [
          {
            "name": "Caramel",
            "price": 1,
            "available": true
          },
          {
            "name": "Hazelnut",
            "price": 1,
            "available": true
          },
          {
            "name": "French Vanilla",
            "price": 1,
            "available": true
          },
          {
            "name": "Butterscotch",
            "price": 1,
            "available": true
          },
          {
            "name": "Popcorn",
            "price": 1,
            "available": true
          },
          {
            "name": "Mint",
            "price": 1,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 136,
    "name": "Tea",
    "price": 0,
    "category": "Beverages",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Tea — prepared by He & She Cafe.",
    "image": "images/tea.jpg",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 4,
            "available": true
          },
          {
            "name": "Cold",
            "price": 4.5,
            "available": true
          }
        ]
      },
      {
        "name": "Tea type",
        "multi": false,
        "options": [
          {
            "name": "Darjeeling Grey",
            "price": 0,
            "available": true
          },
          {
            "name": "Earl Grey",
            "price": 0,
            "available": true
          },
          {
            "name": "Rooibos",
            "price": 0,
            "available": true
          },
          {
            "name": "English Breakfast",
            "price": 0,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 137,
    "name": "Cappuccino Milkshake",
    "price": 10,
    "category": "Milkshakes",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Cappuccino Milkshake — prepared by He & She Cafe.",
    "image": "images/cappuccino-milkshake.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 138,
    "name": "Mocha Milkshake",
    "price": 11,
    "category": "Milkshakes",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Mocha Milkshake — prepared by He & She Cafe.",
    "image": "images/mocha-milkshake.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 139,
    "name": "White Mocha Milkshake",
    "price": 11,
    "category": "Milkshakes",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "White Mocha Milkshake — prepared by He & She Cafe.",
    "image": "images/white-mocha-milkshake.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 140,
    "name": "Chocolate Milkshake",
    "price": 9,
    "category": "Milkshakes",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Chocolate Milkshake — prepared by He & She Cafe.",
    "image": "images/chocolate-milkshake.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 141,
    "name": "Vanilla Milkshake",
    "price": 9,
    "category": "Milkshakes",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Vanilla Milkshake — prepared by He & She Cafe.",
    "image": "images/vanilla-milkshake.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 142,
    "name": "Matcha Green Tea Milkshake",
    "price": 9,
    "category": "Milkshakes",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Matcha Green Tea Milkshake — prepared by He & She Cafe.",
    "image": "images/matcha-green-tea-milkshake.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 143,
    "name": "Purple Sweet Potato Milkshake",
    "price": 9,
    "category": "Milkshakes",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Purple Sweet Potato Milkshake — prepared by He & She Cafe.",
    "image": "images/purple-sweet-potato-milkshake.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 144,
    "name": "Fruit Smoothie",
    "price": 5,
    "category": "Beverages",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Fruit Smoothie — prepared by He & She Cafe.",
    "image": "images/fruit-smoothie.jpg",
    "available": true,
    "groups": [
      {
        "name": "Flavour",
        "multi": false,
        "options": [
          {
            "name": "Strawberry",
            "price": 0,
            "available": true
          },
          {
            "name": "Mango",
            "price": 0,
            "available": true
          },
          {
            "name": "Blackcurrant",
            "price": 0,
            "available": true
          },
          {
            "name": "Kiwi",
            "price": 0,
            "available": true
          },
          {
            "name": "Orange",
            "price": 0,
            "available": true
          },
          {
            "name": "Pink Guava",
            "price": 0,
            "available": true
          },
          {
            "name": "Soursop",
            "price": 0,
            "available": true
          },
          {
            "name": "Lemon",
            "price": 0,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 145,
    "name": "Fruit Yogurt",
    "price": 6.5,
    "category": "Beverages",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Fruit Yogurt — prepared by He & She Cafe.",
    "image": "images/fruit-yogurt.jpg",
    "available": true,
    "groups": [
      {
        "name": "Flavour",
        "multi": false,
        "options": [
          {
            "name": "Strawberry",
            "price": 0,
            "available": true
          },
          {
            "name": "Mango",
            "price": 0,
            "available": true
          },
          {
            "name": "Blackcurrant",
            "price": 0,
            "available": true
          },
          {
            "name": "Kiwi",
            "price": 0,
            "available": true
          },
          {
            "name": "Orange",
            "price": 0,
            "available": true
          },
          {
            "name": "Pink Guava",
            "price": 0,
            "available": true
          },
          {
            "name": "Soursop",
            "price": 0,
            "available": true
          },
          {
            "name": "Lemon",
            "price": 0,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 146,
    "name": "Sparkling Soda",
    "price": 6.5,
    "category": "Beverages",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Sparkling Soda — prepared by He & She Cafe.",
    "image": "images/sparkling-soda.jpg",
    "available": true,
    "groups": [
      {
        "name": "Flavour",
        "multi": false,
        "options": [
          {
            "name": "Strawberry",
            "price": 0,
            "available": true
          },
          {
            "name": "Mango",
            "price": 0,
            "available": true
          },
          {
            "name": "Blackcurrant",
            "price": 0,
            "available": true
          },
          {
            "name": "Kiwi",
            "price": 0,
            "available": true
          },
          {
            "name": "Orange",
            "price": 0,
            "available": true
          },
          {
            "name": "Pink Guava",
            "price": 0,
            "available": true
          },
          {
            "name": "Soursop",
            "price": 0,
            "available": true
          },
          {
            "name": "Lemon",
            "price": 0,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 147,
    "name": "Fruit Milkshake",
    "price": 9,
    "category": "Beverages",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Fruit Milkshake — prepared by He & She Cafe.",
    "image": "images/fruit-milkshake.jpg",
    "available": true,
    "groups": [
      {
        "name": "Flavour",
        "multi": false,
        "options": [
          {
            "name": "Strawberry",
            "price": 0,
            "available": true
          },
          {
            "name": "Mango",
            "price": 0,
            "available": true
          },
          {
            "name": "Blackcurrant",
            "price": 0,
            "available": true
          },
          {
            "name": "Kiwi",
            "price": 0,
            "available": true
          },
          {
            "name": "Orange",
            "price": 0,
            "available": true
          },
          {
            "name": "Pink Guava",
            "price": 0,
            "available": true
          },
          {
            "name": "Soursop",
            "price": 0,
            "available": true
          },
          {
            "name": "Lemon",
            "price": 0,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 148,
    "name": "Fizzy Mojito Series",
    "price": 6.9,
    "category": "Beverages",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Fizzy Mojito Series — prepared by He & She Cafe.",
    "image": "images/fizzy-mojito-series.jpg",
    "available": true,
    "groups": [
      {
        "name": "Flavour",
        "multi": false,
        "options": [
          {
            "name": "Cucumber",
            "price": 0,
            "available": true
          },
          {
            "name": "Green Apple",
            "price": 0,
            "available": true
          },
          {
            "name": "Mint",
            "price": 0,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 149,
    "name": "Mushroom Soup",
    "price": 7,
    "category": "Meals",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Mushroom Soup — prepared by He & She Cafe.",
    "image": "images/mushroom-soup.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 150,
    "name": "Chicken Porridge",
    "price": 6.5,
    "category": "Meals",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Chicken Porridge — prepared by He & She Cafe.",
    "image": "images/chicken-porridge.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 151,
    "name": "Spaghetti Carbonara",
    "price": 11,
    "category": "Pasta",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Spaghetti Carbonara — prepared by He & She Cafe.",
    "image": "images/spaghetti-carbonara.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 152,
    "name": "Spaghetti Bolognese",
    "price": 10,
    "category": "Pasta",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Spaghetti Bolognese — prepared by He & She Cafe.",
    "image": "images/spaghetti-bolognese.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 153,
    "name": "Spaghetti Aglio Olio",
    "price": 10,
    "category": "Pasta",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Spaghetti Aglio Olio — prepared by He & She Cafe.",
    "image": "images/spaghetti-aglio-olio.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 154,
    "name": "Nasi Lemak Pandan Ayam",
    "price": 8,
    "category": "Meals",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Nasi Lemak Pandan Ayam — prepared by He & She Cafe.",
    "image": "images/nasi-lemak-pandan-ayam.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 155,
    "name": "Buttermilk Chicken with Rice",
    "price": 10,
    "category": "Meals",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Buttermilk Chicken with Rice — prepared by He & She Cafe.",
    "image": "images/buttermilk-chicken-with-rice.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 156,
    "name": "Black Pepper Chicken with Rice",
    "price": 10,
    "category": "Meals",
    "vendor": "He & She Cafe",
    "location": "PAP Level 1",
    "description": "Black Pepper Chicken with Rice — prepared by He & She Cafe.",
    "image": "images/black-pepper-chicken-with-rice.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 157,
    "name": "Chicken Chop",
    "price": 13.9,
    "category": "Western",
    "vendor": "Budak Flat Cafe & Co",
    "location": "UMPSA Library",
    "description": "Chicken Chop — prepared by Budak Flat Cafe & Co.",
    "image": "images/chicken-chop.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 158,
    "name": "Spaghetti Bolognese",
    "price": 13.9,
    "category": "Pasta",
    "vendor": "Budak Flat Cafe & Co",
    "location": "UMPSA Library",
    "description": "Spaghetti Bolognese — prepared by Budak Flat Cafe & Co.",
    "image": "images/spaghetti-bolognese.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 159,
    "name": "Spaghetti Carbonara",
    "price": 13.9,
    "category": "Pasta",
    "vendor": "Budak Flat Cafe & Co",
    "location": "UMPSA Library",
    "description": "Spaghetti Carbonara — prepared by Budak Flat Cafe & Co.",
    "image": "images/spaghetti-carbonara.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 160,
    "name": "Muffins",
    "price": 8.9,
    "category": "Pastries",
    "vendor": "Budak Flat Cafe & Co",
    "location": "UMPSA Library",
    "description": "Muffins — prepared by Budak Flat Cafe & Co.",
    "image": "images/muffins.jpg",
    "available": true,
    "groups": [
      {
        "name": "Flavour",
        "multi": false,
        "options": [
          {
            "name": "Chocolate",
            "price": 0,
            "available": true
          },
          {
            "name": "Banana",
            "price": 0,
            "available": true
          },
          {
            "name": "Butterscotch",
            "price": 0,
            "available": true
          }
        ]
      },
      {
        "name": "Add-ons",
        "multi": true,
        "options": [
          {
            "name": "Caramel Sauce",
            "price": 1.5,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 161,
    "name": "Danish",
    "price": 9.9,
    "category": "Pastries",
    "vendor": "Budak Flat Cafe & Co",
    "location": "UMPSA Library",
    "description": "Danish — prepared by Budak Flat Cafe & Co.",
    "image": "images/danish.jpg",
    "available": true,
    "groups": [
      {
        "name": "Flavour",
        "multi": false,
        "options": [
          {
            "name": "Apple Caramel",
            "price": 0,
            "available": true
          },
          {
            "name": "Burnt Cheese",
            "price": 0,
            "available": true
          }
        ]
      },
      {
        "name": "Add-ons",
        "multi": true,
        "options": [
          {
            "name": "Caramel Sauce",
            "price": 1.5,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 162,
    "name": "Dessert Croissants",
    "price": 10.9,
    "category": "Pastries",
    "vendor": "Budak Flat Cafe & Co",
    "location": "UMPSA Library",
    "description": "Dessert Croissants — prepared by Budak Flat Cafe & Co.",
    "image": "images/dessert-croissants.jpg",
    "available": true,
    "groups": [
      {
        "name": "Flavour",
        "multi": false,
        "options": [
          {
            "name": "Chocolate",
            "price": 0,
            "available": true
          },
          {
            "name": "Biscoff",
            "price": 0,
            "available": true
          },
          {
            "name": "Pistachio",
            "price": 0,
            "available": true
          }
        ]
      },
      {
        "name": "Add-ons",
        "multi": true,
        "options": [
          {
            "name": "Caramel Sauce",
            "price": 1.5,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 163,
    "name": "Mint Tea",
    "price": 6,
    "category": "Beverages",
    "vendor": "Budak Flat Cafe & Co",
    "location": "UMPSA Library",
    "description": "Mint Tea — prepared by Budak Flat Cafe & Co.",
    "image": "images/mint-tea.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 164,
    "name": "Black Tea",
    "price": 6,
    "category": "Beverages",
    "vendor": "Budak Flat Cafe & Co",
    "location": "UMPSA Library",
    "description": "Black Tea — prepared by Budak Flat Cafe & Co.",
    "image": "images/black-tea.jpg",
    "available": true,
    "groups": []
  },
  {
    "id": 165,
    "name": "Americano",
    "price": 0,
    "category": "Coffee",
    "vendor": "Budak Flat Cafe & Co",
    "location": "UMPSA Library",
    "description": "Americano — prepared by Budak Flat Cafe & Co.",
    "image": "images/americano-cafe-and-co.jpg",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 6,
            "available": true
          },
          {
            "name": "Iced",
            "price": 7,
            "available": true
          }
        ]
      }
    ]
  },
  {
    "id": 166,
    "name": "Latte",
    "price": 0,
    "category": "Coffee",
    "vendor": "Budak Flat Cafe & Co",
    "location": "UMPSA Library",
    "description": "Latte — prepared by Budak Flat Cafe & Co.",
    "image": "images/latte.jpg",
    "available": true,
    "groups": [
      {
        "name": "Preparation",
        "multi": false,
        "options": [
          {
            "name": "Hot",
            "price": 8,
            "available": true
          },
          {
            "name": "Iced",
            "price": 9,
            "available": true
          }
        ]
      }
    ]
  }
];
const MEAL_STORAGE_KEY = "budgetBitesMealsV3",
  ORDER_KEY = "budgetBitesOrders",
  CART_KEY = "budgetBitesCart";
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function getMeals() {
  const meals = read(MEAL_STORAGE_KEY, defaultMeals.map((m) => ({ ...m })));
  const meal = meals.find(m => m.vendor === "Cafe FKOM" && m.name === "Nasi Goreng");
  if (meal && meal.groups?.length) {
    meal.price = meal.groups.find(g => g.name === "Variation")?.options.find(o => o.name === "Biasa")?.price ?? 5;
    meal.groups = [];
    write(MEAL_STORAGE_KEY, meals);
  }
  return meals;
}
function saveMeals(meals) {
  write(MEAL_STORAGE_KEY, meals);
}
function formatPrice(n) {
  return "RM" + Number(n).toFixed(2);
}
function esc(s) {
  return String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function picture(m) {
  return `<img class="food-image" src="${esc(m.image)}" alt="${esc(m.name)}" onerror="this.onerror=null;this.src='images/placeholder.svg'">`;
}
function vendorStatus(o, v) {
  return o.vendorStatuses?.[v] || o.status || "Pending";
}
function statusBadge(s) {
  return `<span class="status ${esc(s.toLowerCase().replace(/\s+/g, "-"))}">${esc(s)}</span>`;
}
function toast(s) {
  const t = document.getElementById("toast");
  t.textContent = s;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (t.textContent = ""), 3500);
}

const pickupSteps = ['Pending','Accepted','Preparing','Ready for Pickup','Collected'];
const acceptedStates = pickupSteps.slice(1);
function nextStatuses(s) {
  return s === 'Pending' ? ['Accepted','Rejected'] : pickupSteps.includes(s) && s !== 'Collected' ? [pickupSteps[pickupSteps.indexOf(s)+1]] : [];
}
function orderComplete(o) { return o.items.every(m => ['Collected','Rejected'].includes(vendorStatus(o,m.vendor))); }
function overallStatus(o) {
  const states = [...new Set(o.items.map(m=>vendorStatus(o,m.vendor)))];
  if (states.length === 1) return states[0];
  if (orderComplete(o)) return 'Completed (mixed)';
  if (states.includes('Pending')) return 'Pending';
  return 'In Progress';
}

function vendorInfo(name){return vendorsData.find(v=>v.name===name);}
function directions(name){const v=vendorInfo(name);return v?`<a class="directions" href="${esc(v.map)}" target="_blank" rel="noopener noreferrer">↗ Get Directions</a>`:'';}
function minimum(m){return m.price+(m.groups||[]).filter(g=>!g.multi).reduce((s,g)=>s+Math.min(...g.options.filter(o=>o.available).map(o=>o.price)),0);}
function day(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function orderDay(o){return o.createdAt?day(new Date(o.createdAt)):day(new Date(Number(o.id.replace('BB-',''))));}
function configured(m,choices){if(Object.keys(choices).some(k=>!(m.groups||[]).some(g=>g.name===k)))return null;let price=m.price;for(const g of m.groups||[]){const names=choices[g.name]||[];if(!g.multi&&names.length!==1)return null;for(const n of names){const o=g.options.find(x=>x.name===n&&x.available);if(!o)return null;price+=o.price*(g.name==='Flavour add-on'&&choices.Preparation?.[0]==='Cold'?2:1);if(g.name==='Flavour add-on'&&choices.Preparation?.[0]==='Blend')return null;}}return Math.round(price*100)/100;}

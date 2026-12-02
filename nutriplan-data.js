/* Nutriplan Persona 1&Persona 2 - Base de datos actualizada */
window.NUTRIPLAN_DATA = {
  "profiles": {
    "P01": {
      "id": "P01",
      "name": "Persona 1",
      "kcal": 1950,
      "protein": 150,
      "carbs": 203,
      "fat": 60,
      "notes": "Referencia técnica de ración base 1"
    },
    "P02": {
      "id": "P02",
      "name": "Persona 2",
      "kcal": 1400,
      "protein": 110,
      "carbs": 140,
      "fat": 45,
      "notes": "Referencia técnica de ración base 2"
    }
  },
  "recipes": {
    "R001": {
      "id": "R001",
      "version": "1.0",
      "name": "Pollo con salsa de champiñones y patata",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "POLLO",
        "PATATA",
        "ALTA_PROTEINA",
        "COCINA_COMPARTIDA"
      ],
      "notes": "Salsa para los dos: 200 ml de leche evaporada + 85 g de champiñones escurridos. Mantener la cebolla y el aceite indicados. Cocinar el pollo con la salsa y preparar las patatas aparte. Si se mezcla todo el pollo con la salsa, pesar el conjunto cocinado para repartir las raciones.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 650.73,
          "protein": 51.506,
          "carbs": 78.14500000000001,
          "fat": 14.739,
          "p_pct": 0.31634920269326144,
          "c_pct": 0.479965604870596,
          "f_pct": 0.2036851924361425,
          "goal_pct": 0.3337076923076923
        },
        "P02": {
          "kcal": 473.42,
          "protein": 36.709,
          "carbs": 58.035000000000004,
          "fat": 10.531,
          "p_pct": 0.3099407921816129,
          "c_pct": 0.49000010553978324,
          "f_pct": 0.20005910227860393,
          "goal_pct": 0.3381571428571429
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cruda",
            "grams": 150,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A002",
            "food": "Patata",
            "grams": 400,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A003",
            "food": "Champiñones laminados",
            "grams": 49,
            "note": "parte proporcional de 85 g totales escurridos",
            "state": "peso escurrido"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 50,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A005",
            "food": "Leche evaporada parcialmente desnatada",
            "grams": 116,
            "note": "parte proporcional de 200 ml totales",
            "state": "producto"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 7,
            "note": "",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cruda",
            "grams": 105,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A002",
            "food": "Patata",
            "grams": 300,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A003",
            "food": "Champiñones laminados",
            "grams": 36,
            "note": "parte proporcional de 85 g totales escurridos",
            "state": "peso escurrido"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 35,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A005",
            "food": "Leche evaporada parcialmente desnatada",
            "grams": 84,
            "note": "parte proporcional de 200 ml totales",
            "state": "producto"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 5,
            "note": "",
            "state": "producto"
          }
        ]
      },
      "mix_mode": "joint",
      "code": "REC-001"
    },
    "R002": {
      "id": "R002",
      "code": "REC-002",
      "version": "2.0",
      "name": "Yogur griego ligero con fruta y gotas de chocolate",
      "type": "MERIENDA",
      "status": "ACTIVA",
      "tags": [
        "MERIENDA",
        "YOGUR",
        "FRUTA",
        "CHOCOLATE",
        "SIN_WHEY"
      ],
      "notes": "Fruta base: melocotón. Persona 1: 150 g sin hueso; Persona 2: 120 g. Puede sustituirse por plátano cuando interese subir hidratos: usar 100 g para Persona 1 y 80 g para Persona 2. La sustitución por plátano aumenta aproximadamente 30 kcal y 9 g HC en la ración de Persona 1. No lleva proteína en polvo.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 233.55,
          "protein": 16.15,
          "carbs": 28.95,
          "fat": 6.7,
          "p_pct": 0.26838388034898214,
          "c_pct": 0.48109680099709184,
          "f_pct": 0.25051931865392607,
          "goal_pct": 0.11976923076923078
        },
        "P02": {
          "kcal": 186.84,
          "protein": 12.92,
          "carbs": 23.16,
          "fat": 5.36,
          "p_pct": 0.26838388034898214,
          "c_pct": 0.4810968009970918,
          "f_pct": 0.25051931865392607,
          "goal_pct": 0.13345714285714286
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A007",
            "food": "Yogur griego ligero natural Hacendado",
            "grams": 250,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A042",
            "food": "Melocotón",
            "grams": 150,
            "note": "peso sin hueso",
            "state": "crudo"
          },
          {
            "food_id": "A010",
            "food": "Gotas de chocolate para fundir Hacendado",
            "grams": 5,
            "note": "",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A007",
            "food": "Yogur griego ligero natural Hacendado",
            "grams": 200,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A042",
            "food": "Melocotón",
            "grams": 120,
            "note": "peso sin hueso",
            "state": "crudo"
          },
          {
            "food_id": "A010",
            "food": "Gotas de chocolate para fundir Hacendado",
            "grams": 4,
            "note": "",
            "state": "producto"
          }
        ]
      }
    },
    "R004": {
      "id": "R004",
      "version": "1.0",
      "name": "Salmón con arroz y salteado de verduras asadas",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "SALMON",
        "ARROZ",
        "VERDURAS",
        "RAPIDA",
        "OMEGA3",
        "MERCADONA"
      ],
      "notes": "Salmón a la plancha/airfryer, arroz al microondas y verduras salteadas. 0 g de aceite añadido: NO AÑADIR ACEITE.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 659.92,
          "protein": 39.009,
          "carbs": 66.75999999999999,
          "fat": 24.751,
          "p_pct": 0.24160350553934054,
          "c_pct": 0.4134802232768431,
          "f_pct": 0.3449162711838163,
          "goal_pct": 0.3384205128205128
        },
        "P02": {
          "kcal": 472.5,
          "protein": 25.29,
          "carbs": 56.4,
          "fat": 15.03,
          "p_pct": 0.21894682163495877,
          "c_pct": 0.4882799818193624,
          "f_pct": 0.29277319654567885,
          "goal_pct": 0.3375
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A017",
            "food": "Salmón en lomos",
            "grams": 150,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A018",
            "food": "Arroz ultracongelado",
            "grams": 167,
            "note": "1 porción aprox.",
            "state": "producto"
          },
          {
            "food_id": "A019",
            "food": "Salteado de verduras asadas ultracongeladas",
            "grams": 250,
            "note": "",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A017",
            "food": "Salmón en lomos",
            "grams": 90,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A018",
            "food": "Arroz ultracongelado",
            "grams": 150,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A019",
            "food": "Salteado de verduras asadas ultracongeladas",
            "grams": 180,
            "note": "",
            "state": "producto"
          }
        ]
      },
      "mix_mode": "joint",
      "code": "REC-004"
    },
    "R005": {
      "id": "R005",
      "version": "1.0",
      "name": "Pollo con pisto y patatas",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "POLLO",
        "PISTO",
        "PATATA",
        "RAPIDA",
        "MERCADONA",
        "COCINA_COMPARTIDA"
      ],
      "notes": "Usar 1 brick completo de pisto entre los dos. Patatas al microondas con aceite en spray medido: 3 g para él y 2 g para ella.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 681.6,
          "protein": 48.26,
          "carbs": 82.88,
          "fat": 16.740000000000002,
          "p_pct": 0.28589200556855543,
          "c_pct": 0.49098071739581167,
          "f_pct": 0.22312727703563287,
          "goal_pct": 0.3495384615384616
        },
        "P02": {
          "kcal": 485.8,
          "protein": 32.28,
          "carbs": 61.64,
          "fat": 11.719999999999999,
          "p_pct": 0.2683514839138748,
          "c_pct": 0.5124282982791587,
          "f_pct": 0.2192202178069665,
          "goal_pct": 0.34700000000000003
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cruda",
            "grams": 170,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A002",
            "food": "Patata",
            "grams": 400,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A020",
            "food": "Fritada pisto Hacendado",
            "grams": 220,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 3,
            "note": "spray para patatas",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cruda",
            "grams": 110,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A002",
            "food": "Patata",
            "grams": 300,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A020",
            "food": "Fritada pisto Hacendado",
            "grams": 160,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 2,
            "note": "spray para patatas",
            "state": "producto"
          }
        ]
      },
      "mix_mode": "joint",
      "code": "REC-005"
    },
    "R007": {
      "id": "R007",
      "version": "1.5",
      "name": "Wrap tipo campero de pavo, huevo y Havarti",
      "type": "CENA",
      "status": "ACTIVA",
      "tags": [
        "WRAP",
        "PAVO",
        "HUEVO",
        "HAVARTI",
        "GRILL",
        "ALTA_PROTEINA",
        "RAPIDA",
        "MERCADONA"
      ],
      "notes": "Wrap tipo campero. Persona 1: 1 tortilla de avena de 60 g. Persona 2: 1 tortilla de 60 g. Huevo en tortilla francesa fina. Persona 1: 4 lonchas de pavo + 1 loncha Havarti. Persona 2: 3 lonchas de pavo + 1 loncha Havarti. Salsa de yogur con especias, sin mostaza. Sin cebolla caramelizada. 1 g de AOVE spray para la tortilla. La tortilla de avena queda fijada en 60 g (1 unidad) y no se escala parcialmente. El cálculo nutricional de esta receta se realiza a partir de los gramos finales de cada ingrediente para respetar correctamente los alimentos fijados.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 441.5,
          "protein": 44.775000000000006,
          "carbs": 26.18,
          "fat": 16.650000000000002,
          "p_pct": 0.41298683330643116,
          "c_pct": 0.2414739317914543,
          "f_pct": 0.3455392349021145,
          "goal_pct": 0.24097435897435895
        },
        "P02": {
          "kcal": 419.25,
          "protein": 39.900000000000006,
          "carbs": 26.179999999999996,
          "fat": 16.325,
          "p_pct": 0.3880898248003016,
          "c_pct": 0.25464139381633816,
          "f_pct": 0.3572687813833602,
          "goal_pct": 0.31975
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A021",
            "food": "Tortillas de avena 51% Hacendado",
            "grams": 60,
            "note": "1 tortilla de 60 g",
            "state": "producto"
          },
          {
            "food_id": "A012",
            "food": "Pechuga de pavo en lonchas",
            "grams": 100,
            "note": "4 lonchas aprox.",
            "state": "producto"
          },
          {
            "food_id": "A016",
            "food": "Huevo entero",
            "grams": 60,
            "note": "1 huevo; tortilla francesa fina",
            "state": "crudo"
          },
          {
            "food_id": "A013",
            "food": "Queso Havarti light",
            "grams": 25,
            "note": "1 loncha",
            "state": "producto"
          },
          {
            "food_id": "A007",
            "food": "Yogur griego natural",
            "grams": 30,
            "note": "salsa de yogur con especias",
            "state": "producto"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 1,
            "note": "spray para tortilla de huevo",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A021",
            "food": "Tortillas de avena 51% Hacendado",
            "grams": 60,
            "note": "1 tortilla de 60 g",
            "state": "producto"
          },
          {
            "food_id": "A012",
            "food": "Pechuga de pavo en lonchas",
            "grams": 75,
            "note": "3 lonchas aprox.",
            "state": "producto"
          },
          {
            "food_id": "A016",
            "food": "Huevo entero",
            "grams": 60,
            "note": "1 huevo; tortilla francesa fina",
            "state": "crudo"
          },
          {
            "food_id": "A013",
            "food": "Queso Havarti light",
            "grams": 25,
            "note": "1 loncha",
            "state": "producto"
          },
          {
            "food_id": "A007",
            "food": "Yogur griego natural",
            "grams": 30,
            "note": "salsa de yogur con especias",
            "state": "producto"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 1,
            "note": "spray para tortilla de huevo",
            "state": "producto"
          }
        ]
      },
      "code": "REC-007",
      "locked_food_ids": [
        "A021"
      ],
      "calculation_mode": "INGREDIENT_SUM"
    },
    "R008": {
      "id": "R008",
      "version": "1.0",
      "name": "Batido proteico helado · día normal",
      "type": "MERIENDA",
      "status": "ACTIVA",
      "tags": [
        "BATIDO",
        "ALTA_PROTEINA",
        "RAPIDA",
        "DIA_NORMAL"
      ],
      "notes": "Batir todos los ingredientes hasta obtener textura de helado/batido espeso. Versión reducida proporcionalmente respecto a la original, incluido el hielo.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 265,
          "protein": 26.886297376093292,
          "carbs": 32.91253644314869,
          "fat": 2.317784256559767,
          "p_pct": 0.41354723707664875,
          "c_pct": 0.5062388591800356,
          "f_pct": 0.08021390374331551,
          "goal_pct": 0.1358974358974359
        },
        "P02": {
          "kcal": 190.25641025641025,
          "protein": 19.30298273155416,
          "carbs": 23.629513343799058,
          "fat": 1.664050235478807,
          "p_pct": 0.41354723707664875,
          "c_pct": 0.5062388591800356,
          "f_pct": 0.08021390374331551,
          "goal_pct": 0.1358974358974359
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A008",
            "food": "Plátano",
            "grams": 58,
            "note": "",
            "state": "parte comestible"
          },
          {
            "food_id": "A022",
            "food": "Harina de avena Hacendado",
            "grams": 23,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A023",
            "food": "Evolate 2.0 Chocolate",
            "grams": 23,
            "note": "",
            "state": "polvo"
          },
          {
            "food_id": "A024",
            "food": "Leche desnatada Covap",
            "grams": 97,
            "note": "≈97 ml",
            "state": "producto"
          },
          {
            "food_id": "A025",
            "food": "Hielo",
            "grams": 97,
            "note": "reducido proporcionalmente",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A008",
            "food": "Plátano",
            "grams": 42,
            "note": "",
            "state": "parte comestible"
          },
          {
            "food_id": "A022",
            "food": "Harina de avena Hacendado",
            "grams": 17,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A023",
            "food": "Evolate 2.0 Chocolate",
            "grams": 17,
            "note": "",
            "state": "polvo"
          },
          {
            "food_id": "A024",
            "food": "Leche desnatada Covap",
            "grams": 70,
            "note": "≈70 ml",
            "state": "producto"
          },
          {
            "food_id": "A025",
            "food": "Hielo",
            "grams": 70,
            "note": "reducido proporcionalmente",
            "state": "producto"
          }
        ]
      },
      "code": "REC-008"
    },
    "R009": {
      "id": "R009",
      "version": "1.0",
      "name": "Batido proteico helado · postentreno",
      "type": "MERIENDA",
      "status": "ACTIVA",
      "tags": [
        "BATIDO",
        "ALTA_PROTEINA",
        "POSTENTRENO",
        "RECUPERACION"
      ],
      "notes": "Receta original de Indya. Batir todos los ingredientes hasta obtener textura de helado/batido espeso.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 343,
          "protein": 34.8,
          "carbs": 42.6,
          "fat": 3,
          "p_pct": 0.41354723707664875,
          "c_pct": 0.5062388591800356,
          "f_pct": 0.08021390374331551,
          "goal_pct": 0.1758974358974359
        },
        "P02": {
          "kcal": 246.25641025641025,
          "protein": 24.98461538461538,
          "carbs": 30.584615384615386,
          "fat": 2.1538461538461537,
          "p_pct": 0.41354723707664875,
          "c_pct": 0.5062388591800356,
          "f_pct": 0.08021390374331551,
          "goal_pct": 0.1758974358974359
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A008",
            "food": "Plátano",
            "grams": 75,
            "note": "",
            "state": "parte comestible"
          },
          {
            "food_id": "A022",
            "food": "Harina de avena Hacendado",
            "grams": 30,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A023",
            "food": "Evolate 2.0 Chocolate",
            "grams": 30,
            "note": "1 scoop",
            "state": "polvo"
          },
          {
            "food_id": "A024",
            "food": "Leche desnatada Covap",
            "grams": 125,
            "note": "125 ml",
            "state": "producto"
          },
          {
            "food_id": "A025",
            "food": "Hielo",
            "grams": 125,
            "note": "",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A008",
            "food": "Plátano",
            "grams": 54,
            "note": "",
            "state": "parte comestible"
          },
          {
            "food_id": "A022",
            "food": "Harina de avena Hacendado",
            "grams": 22,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A023",
            "food": "Evolate 2.0 Chocolate",
            "grams": 22,
            "note": "1 scoop",
            "state": "polvo"
          },
          {
            "food_id": "A024",
            "food": "Leche desnatada Covap",
            "grams": 90,
            "note": "≈90 ml",
            "state": "producto"
          },
          {
            "food_id": "A025",
            "food": "Hielo",
            "grams": 90,
            "note": "",
            "state": "producto"
          }
        ]
      },
      "code": "REC-009"
    },
    "R010": {
      "id": "R010",
      "version": "1.0",
      "name": "Batido de proteína con cacao",
      "type": "SUPLEMENTACION",
      "status": "ACTIVA",
      "tags": [
        "BATIDO",
        "ALTA_PROTEINA",
        "RAPIDA",
        "SIN_COCCION",
        "SUPLEMENTACION"
      ],
      "notes": "Mezclar o batir la leche con la whey y el cacao desgrasado en polvo. El cacao está calculado con la etiqueta real del producto Mercadona (375 kcal/100 g).",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 220.25,
          "protein": 32.775,
          "carbs": 15.315,
          "fat": 2.8,
          "p_pct": 0.602592388306674,
          "c_pct": 0.2815774958632102,
          "f_pct": 0.11583011583011583,
          "goal_pct": 0.11294871794871796
        },
        "P02": {
          "kcal": 161.6,
          "protein": 24.006666666666668,
          "carbs": 11.118666666666666,
          "fat": 2.1,
          "p_pct": 0.6024207242097516,
          "c_pct": 0.27901063144599375,
          "f_pct": 0.11856864434425478,
          "goal_pct": 0.11542857142857142
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A024",
            "food": "Leche desnatada Covap",
            "grams": 250,
            "note": "≈250 ml",
            "state": "producto"
          },
          {
            "food_id": "A009",
            "food": "Impact Whey Protein sin sabor",
            "grams": 30,
            "note": "1 scoop aprox.",
            "state": "polvo"
          },
          {
            "food_id": "A026",
            "food": "Cacao desgrasado en polvo",
            "grams": 5,
            "note": "",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A024",
            "food": "Leche desnatada Covap",
            "grams": 180,
            "note": "≈180 ml",
            "state": "producto"
          },
          {
            "food_id": "A009",
            "food": "Impact Whey Protein sin sabor",
            "grams": 22,
            "note": "",
            "state": "polvo"
          },
          {
            "food_id": "A026",
            "food": "Cacao desgrasado en polvo",
            "grams": 4,
            "note": "",
            "state": "producto"
          }
        ]
      },
      "code": "REC-010"
    },
    "R011": {
      "id": "R011",
      "version": "2.0",
      "name": "Tostada de tomate, pavo y aceite",
      "type": "DESAYUNO",
      "status": "ACTIVA",
      "tags": [
        "TOSTADA",
        "PAVO",
        "CAFE",
        "RAPIDA",
        "MERCADONA"
      ],
      "notes": "Pan baguette con tomate natural rallado, pechuga de pavo y AOVE medido. El café con leche se registra ahora por separado en la sección Cafés del menú diario.",
      "image": "images/REC-011.webp",
      "image_status": "GENERADA",
      "summary": {
        "P01": {
          "kcal": 317.2,
          "protein": 21.95,
          "carbs": 43.55,
          "fat": 6.9,
          "p_pct": 0.2709040419623573,
          "c_pct": 0.5374884294970688,
          "f_pct": 0.1916075285405739,
          "goal_pct": 0.18974358974358974
        },
        "P02": {
          "kcal": 233.23,
          "protein": 16.1415,
          "carbs": 32.021499999999996,
          "fat": 5.072,
          "p_pct": 0.2709441879983215,
          "c_pct": 0.5374989509022241,
          "f_pct": 0.1915568610994545,
          "goal_pct": 0.19424999999999998
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A027",
            "food": "Pan baguette",
            "grams": 75,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A028",
            "food": "Pechuga de pavo 92%",
            "grams": 75,
            "note": "Mercadona",
            "state": "producto"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 3,
            "note": "≈3 ml",
            "state": "producto"
          },
          {
            "food_id": "A029",
            "food": "Tomate rallado",
            "grams": 100,
            "note": "tomate natural rallado",
            "state": "crudo"
          }
        ],
        "P02": [
          {
            "food_id": "A027",
            "food": "Pan baguette",
            "grams": 55,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A028",
            "food": "Pechuga de pavo 92%",
            "grams": 55,
            "note": "Mercadona",
            "state": "producto"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 2,
            "note": "≈2 ml",
            "state": "producto"
          },
          {
            "food_id": "A029",
            "food": "Tomate rallado",
            "grams": 75,
            "note": "tomate natural rallado",
            "state": "crudo"
          }
        ]
      },
      "code": "REC-011"
    },
    "R012": {
      "id": "R012",
      "version": "1.2",
      "name": "Campero de espelta con huevo, pollo y Havarti",
      "type": "CENA",
      "status": "ACTIVA",
      "tags": [
        "TOSTA",
        "HUEVO",
        "HAVARTI",
        "ALTA_PROTEINA",
        "RAPIDA",
        "MERCADONA"
      ],
      "notes": "Mantener la receta base tal como está y añadir tomate y lechuga. La pechuga de pollo se pesa ya cocinada tras pasarla por air fryer. Si se necesita una cena con más o menos energía, utilizar el control de calorías de la propia receta en Nutriplan. Añadir 30 g de yogur griego ligero con especias como salsa. Pan integral 100% espelta: 70 g = 2 rebanadas, cantidad fija. El resultado nutricional se recalcula a partir de los gramos finales visibles.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 401.0950704225352,
          "protein": 33.9287323943662,
          "carbs": 32.90788732394366,
          "fat": 14.156338028149012,
          "p_pct": 0.3437966283116366,
          "c_pct": 0.3334525020071095,
          "f_pct": 0.3227508696812539,
          "goal_pct": 0.20568977970386418
        },
        "P02": {
          "kcal": 373.74507042253515,
          "protein": 30.308732394366192,
          "carbs": 31.657887323943665,
          "fat": 13.116338028149013,
          "p_pct": 0.3313212619315205,
          "c_pct": 0.34606960930522424,
          "f_pct": 0.32260912876325515,
          "goal_pct": 0.2669607645875251
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A059",
            "food": "Pan integral 100% espelta",
            "grams": 70,
            "note": "2 rebanadas de 35 g · cantidad fija",
            "state": "producto"
          },
          {
            "food_id": "A073",
            "food": "Pechuga de pollo cocinada air fryer",
            "grams": 50,
            "note": "peso cocinado",
            "state": "cocinado"
          },
          {
            "food_id": "A013",
            "food": "Queso Havarti light",
            "grams": 25,
            "note": "1 loncha",
            "state": "producto"
          },
          {
            "food_id": "A016",
            "food": "Huevo entero",
            "grams": 60,
            "note": "1 huevo",
            "state": "crudo"
          },
          {
            "food_id": "A029",
            "food": "Tomate",
            "grams": 100,
            "note": "rodajas o rallado",
            "state": "crudo"
          },
          {
            "food_id": "A030",
            "food": "Lechuga",
            "grams": 50,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A007",
            "food": "Yogur griego natural",
            "grams": 30,
            "note": "salsa de yogur con especias",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A059",
            "food": "Pan integral 100% espelta",
            "grams": 70,
            "note": "2 rebanadas de 35 g · cantidad fija",
            "state": "producto"
          },
          {
            "food_id": "A073",
            "food": "Pechuga de pollo cocinada air fryer",
            "grams": 40,
            "note": "peso cocinado",
            "state": "cocinado"
          },
          {
            "food_id": "A013",
            "food": "Queso Havarti light",
            "grams": 20,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A016",
            "food": "Huevo entero",
            "grams": 60,
            "note": "1 huevo",
            "state": "crudo"
          },
          {
            "food_id": "A029",
            "food": "Tomate",
            "grams": 80,
            "note": "rodajas o rallado",
            "state": "crudo"
          },
          {
            "food_id": "A030",
            "food": "Lechuga",
            "grams": 40,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A007",
            "food": "Yogur griego natural",
            "grams": 30,
            "note": "salsa de yogur con especias",
            "state": "producto"
          }
        ]
      },
      "code": "REC-012",
      "locked_food_ids": [
        "A059"
      ],
      "calculation_mode": "INGREDIENT_SUM"
    },
    "R013": {
      "id": "R013",
      "version": "1.1",
      "name": "Tallarines carbonara cremosa con pollo y champiñones",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "PASTA",
        "POLLO",
        "CARBONARA",
        "CHAMPIÑONES",
        "COCINA_COMPARTIDA",
        "ALTA_PROTEINA"
      ],
      "notes": "Pimienta negra abundante; ajo en polvo y una pizca de nuez moscada opcionales. Cocer la pasta aparte. Cocinar cebolla, pollo y champiñones. Una vez terminada y pesada toda la preparación, repartir aproximadamente 57% para Persona 1 y 43% para Persona 2.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 567,
          "protein": 46.7,
          "carbs": 76.4,
          "fat": 9.7,
          "p_pct": 0.32223563912368464,
          "c_pct": 0.5271692254614456,
          "f_pct": 0.15059513541486974,
          "goal_pct": 0.33076923076923076
        },
        "P02": {
          "kcal": 407,
          "protein": 33.7,
          "carbs": 57.4,
          "fat": 5.7,
          "p_pct": 0.32427231176329085,
          "c_pct": 0.552321385614626,
          "f_pct": 0.12340630262208324,
          "goal_pct": 0.3464285714285714
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A031",
            "food": "Tallarines secos",
            "grams": 82.6,
            "note": "pesar en seco",
            "state": "seco"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cruda",
            "grams": 108.3,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A005",
            "food": "Leche evaporada parcialmente desnatada",
            "grams": 114,
            "note": "≈200 ml",
            "state": "producto"
          },
          {
            "food_id": "A003",
            "food": "Champiñones laminados",
            "grams": 48.4,
            "note": "peso escurrido",
            "state": "peso escurrido"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 45.6,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A032",
            "food": "Pimienta negra",
            "grams": 0.5,
            "note": "al gusto",
            "state": "producto"
          },
          {
            "food_id": "A033",
            "food": "Ajo en polvo",
            "grams": 0.5,
            "note": "opcional",
            "state": "producto"
          },
          {
            "food_id": "A034",
            "food": "Nuez moscada",
            "grams": 0.2,
            "note": "opcional",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A031",
            "food": "Tallarines secos",
            "grams": 62.4,
            "note": "pesar en seco",
            "state": "seco"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cruda",
            "grams": 81.7,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A005",
            "food": "Leche evaporada parcialmente desnatada",
            "grams": 86,
            "note": "≈200 ml",
            "state": "producto"
          },
          {
            "food_id": "A003",
            "food": "Champiñones laminados",
            "grams": 36.5,
            "note": "peso escurrido",
            "state": "peso escurrido"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 34.4,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A032",
            "food": "Pimienta negra",
            "grams": 0.5,
            "note": "al gusto",
            "state": "producto"
          },
          {
            "food_id": "A033",
            "food": "Ajo en polvo",
            "grams": 0.5,
            "note": "opcional",
            "state": "producto"
          },
          {
            "food_id": "A034",
            "food": "Nuez moscada",
            "grams": 0.2,
            "note": "opcional",
            "state": "producto"
          }
        ]
      },
      "mix_mode": "joint",
      "code": "REC-013"
    },
    "R014": {
      "id": "R014",
      "code": "REC-014",
      "version": "1.2",
      "name": "Wrap de pollo, Havarti y salsa de yogur",
      "type": "CENA",
      "status": "ACTIVA",
      "tags": [
        "WRAP",
        "POLLO",
        "HAVARTI",
        "SALSA_YOGUR",
        "RAPIDA",
        "MERCADONA"
      ],
      "notes": "Wrap con pechuga de pollo, 1 tortilla de avena completa de 60 g, Havarti light, cebolla, lechuga y salsa de yogur con especias. Sin huevo. La tortilla es una unidad indivisible: siempre 60 g para Persona 1 y Persona 2 y no participa en el escalado.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 370.75,
          "protein": 36.2,
          "carbs": 31.4,
          "fat": 10.45,
          "p_pct": 0.3973110166003567,
          "c_pct": 0.3446288928522431,
          "f_pct": 0.2580600905474002,
          "goal_pct": 0.23012820512820512
        },
        "P02": {
          "kcal": 325.05,
          "protein": 29.95,
          "carbs": 30.9,
          "fat": 8.6,
          "p_pct": 0.3734413965087282,
          "c_pct": 0.38528678304239405,
          "f_pct": 0.24127182044887782,
          "goal_pct": 0.2571428571428571
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 30,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A021",
            "food": "Tortillas de avena 51% Hacendado",
            "grams": 60,
            "note": "1 tortilla completa de 60 g · indivisible",
            "state": "producto"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cruda",
            "grams": 75,
            "note": "sustituye al pavo de la receta original",
            "state": "crudo"
          },
          {
            "food_id": "A013",
            "food": "Queso Havarti light",
            "grams": 25,
            "note": "1 loncha",
            "state": "producto"
          },
          {
            "food_id": "A030",
            "food": "Lechuga",
            "grams": 20,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A007",
            "food": "Yogur griego natural",
            "grams": 60,
            "note": "salsa de yogur con especias",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 25,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A021",
            "food": "Tortillas de avena 51% Hacendado",
            "grams": 60,
            "note": "1 tortilla completa de 60 g · indivisible",
            "state": "producto"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cruda",
            "grams": 60,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A013",
            "food": "Queso Havarti light",
            "grams": 20,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A030",
            "food": "Lechuga",
            "grams": 20,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A007",
            "food": "Yogur griego natural",
            "grams": 45,
            "note": "salsa de yogur con especias",
            "state": "producto"
          }
        ]
      },
      "locked_food_ids": [
        "A021"
      ],
      "hard_locked_food_ids": [
        "A021"
      ]
    },
    "R015": {
      "id": "R015",
      "code": "REC-015",
      "version": "2.0",
      "name": "Overnight oats con cacao",
      "type": "DESAYUNO",
      "status": "ACTIVA",
      "tags": [
        "OVERNIGHT_OATS",
        "AVENA",
        "CACAO",
        "DESAYUNO",
        "PREPARACION_ANTICIPADA"
      ],
      "notes": "Preparar la noche anterior mezclando los copos de avena, chía, cacahuete desgrasado, yogur, leche desnatada y cacao puro. Dejar reposar en la nevera. No lleva proteína en polvo ni muesli. El café con leche se registra por separado.",
      "image": "images/REC-015.webp",
      "image_status": "GENERADA",
      "summary": {
        "P01": {
          "kcal": 266.2,
          "protein": 17.645,
          "carbs": 27,
          "fat": 8.149999999999999,
          "p_pct": 0.2801571865200651,
          "c_pct": 0.4286905092684476,
          "f_pct": 0.2911523042114873,
          "goal_pct": 0.19282051282051282
        },
        "P02": {
          "kcal": 212.16,
          "protein": 13.836,
          "carbs": 21.28,
          "fat": 6.66,
          "p_pct": 0.2761621524520469,
          "c_pct": 0.424742021117343,
          "f_pct": 0.29909582643061017,
          "goal_pct": 0.21428571428571427
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A021",
            "food": "Copos de avena",
            "grams": 25,
            "note": "",
            "state": "seco"
          },
          {
            "food_id": "A036",
            "food": "Semillas de chía Hacendado",
            "grams": 10,
            "note": "",
            "state": "seco"
          },
          {
            "food_id": "A037",
            "food": "Cacahuete desgrasado en polvo",
            "grams": 5,
            "note": "",
            "state": "polvo"
          },
          {
            "food_id": "A007",
            "food": "Yogur griego ligero natural",
            "grams": 60,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A005",
            "food": "Leche desnatada",
            "grams": 150,
            "note": "150 ml dentro del overnight",
            "state": "producto"
          },
          {
            "food_id": "A026",
            "food": "Cacao puro desgrasado en polvo",
            "grams": 4,
            "note": "",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A021",
            "food": "Copos de avena",
            "grams": 20,
            "note": "",
            "state": "seco"
          },
          {
            "food_id": "A036",
            "food": "Semillas de chía Hacendado",
            "grams": 8,
            "note": "",
            "state": "seco"
          },
          {
            "food_id": "A037",
            "food": "Cacahuete desgrasado en polvo",
            "grams": 4,
            "note": "",
            "state": "polvo"
          },
          {
            "food_id": "A007",
            "food": "Yogur griego ligero natural",
            "grams": 50,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A005",
            "food": "Leche desnatada",
            "grams": 120,
            "note": "120 ml dentro del overnight",
            "state": "producto"
          },
          {
            "food_id": "A026",
            "food": "Cacao puro desgrasado en polvo",
            "grams": 3,
            "note": "",
            "state": "producto"
          }
        ]
      }
    },
    "R016": {
      "id": "R016",
      "mix_mode": "joint",
      "code": "REC-016",
      "version": "1.1",
      "name": "Tallarines con salmón y verduras",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "SALMON",
        "TALLARINES",
        "PASTA",
        "PIMIENTO",
        "CALABACIN",
        "CEBOLLA"
      ],
      "notes": "Cocer los tallarines aparte. Saltear pimiento, calabacín y cebolla en sartén antiadherente y añadir el salmón en dados. Mezclar con la pasta. Condimentar con pimienta negra, ajo en polvo, perejil o eneldo y unas gotas de limón. No se añade aceite de serie porque el salmón ya aporta suficiente grasa. Añadir 25 g de salsa de soja Hacendado para Persona 1 y 19 g para Persona 2. No añadir sal extra.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 607.55,
          "protein": 39.175,
          "carbs": 61.275,
          "fat": 22.535,
          "p_pct": 0.2591731928582652,
          "c_pct": 0.4053819372658634,
          "f_pct": 0.3354448698758714,
          "goal_pct": 0.3031025641025641
        },
        "P02": {
          "kcal": 466.07200000000006,
          "protein": 30.0766,
          "carbs": 46.884600000000006,
          "fat": 17.3218,
          "p_pct": 0.25942584330477575,
          "c_pct": 0.40440331995661377,
          "f_pct": 0.33617083673861053,
          "goal_pct": 0.3238571428571429
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A017",
            "food": "Salmón en lomos",
            "grams": 130,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A031",
            "food": "Tallarines secos",
            "grams": 65,
            "note": "pesar en seco",
            "state": "seco"
          },
          {
            "food_id": "A035",
            "food": "Pimiento",
            "grams": 80,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A038",
            "food": "Calabacín",
            "grams": 120,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 60,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A049",
            "food": "Salsa de soja Hacendado",
            "grams": 25,
            "note": "añadir al final; no añadir sal",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A017",
            "food": "Salmón en lomos",
            "grams": 100,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A031",
            "food": "Tallarines secos",
            "grams": 50,
            "note": "pesar en seco",
            "state": "seco"
          },
          {
            "food_id": "A035",
            "food": "Pimiento",
            "grams": 60,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A038",
            "food": "Calabacín",
            "grams": 90,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 45,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A049",
            "food": "Salsa de soja Hacendado",
            "grams": 19.2,
            "note": "añadir al final; no añadir sal",
            "state": "producto"
          }
        ]
      }
    },
    "R017": {
      "id": "R017",
      "code": "REC-017",
      "version": "1.0",
      "name": "Tallarines con atún al natural y tomate",
      "type": "CENA",
      "status": "ACTIVA",
      "tags": [
        "CENA_HC",
        "CARGA_HIDRATOS",
        "TALLARINES",
        "ATUN",
        "TOMATE",
        "PASTA"
      ],
      "notes": "Cena alta en hidratos pensada especialmente para días previos a una salida de bicicleta. Para los dos se utiliza el tarro entero de 400 g de tomate frito: 220 g para Persona 1 y 180 g para Persona 2. Cocer los tallarines, calentar el tomate y mezclar con el atún escurrido. Condimentar con orégano, pimienta negra y ajo en polvo. No añadir aceite.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 637.2,
          "protein": 37.08,
          "carbs": 98.42,
          "fat": 9.3,
          "p_pct": 0.2370465079111395,
          "c_pct": 0.62918331468755,
          "f_pct": 0.13377017740131053,
          "goal_pct": 0.3267692307692308
        },
        "P02": {
          "kcal": 476.90000000000003,
          "protein": 28.419999999999998,
          "carbs": 72,
          "fat": 7.41,
          "p_pct": 0.24271409355851142,
          "c_pct": 0.6148984776992549,
          "f_pct": 0.1423874287422337,
          "goal_pct": 0.3406428571428572
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A031",
            "food": "Tallarines secos",
            "grams": 100,
            "note": "pesar en seco",
            "state": "seco"
          },
          {
            "food_id": "A041",
            "food": "Atún al natural Hacendado",
            "grams": 100,
            "note": "peso escurrido",
            "state": "peso escurrido"
          },
          {
            "food_id": "A040",
            "food": "Tomate frito Hacendado",
            "grams": 220,
            "note": "",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A031",
            "food": "Tallarines secos",
            "grams": 70,
            "note": "pesar en seco",
            "state": "seco"
          },
          {
            "food_id": "A041",
            "food": "Atún al natural Hacendado",
            "grams": 80,
            "note": "peso escurrido",
            "state": "peso escurrido"
          },
          {
            "food_id": "A040",
            "food": "Tomate frito Hacendado",
            "grams": 180,
            "note": "",
            "state": "producto"
          }
        ]
      }
    },
    "R018": {
      "id": "R018",
      "code": "REC-018",
      "version": "2.0",
      "name": "Pan de molde con mermelada",
      "type": "DESAYUNO",
      "types": [
        "DESAYUNO",
        "MERIENDA"
      ],
      "status": "ACTIVA",
      "tags": [
        "DESAYUNO",
        "MERIENDA",
        "CARGA_HIDRATOS",
        "PAN",
        "MERMELADA",
        "CAFE"
      ],
      "locked_food_ids": [
        "A011",
        "A042",
        "A024",
        "A039"
      ],
      "notes": "Cantidad bloqueada para Persona 1: 2 rebanadas de pan de molde Hacendado (28 g cada una; 56 g total) + 30 g de mermelada de melocotón por rebanada (60 g total). Disponible como desayuno y merienda de carga de hidratos. El café con leche se registra por separado en la sección Cafés.",
      "image": "images/REC-018.webp",
      "image_status": "GENERADA",
      "summary": {
        "P01": {
          "kcal": 249.12,
          "protein": 4.892000000000001,
          "carbs": 52.32,
          "fat": 1.736,
          "p_pct": 0.08004188618737526,
          "c_pct": 0.8560489544814948,
          "f_pct": 0.06390915933112995,
          "goal_pct": 0.15483076923076924
        },
        "P02": {
          "kcal": 187.45,
          "protein": 4.790000000000001,
          "carbs": 38.629999999999995,
          "fat": 1.322,
          "p_pct": 0.10324499671297248,
          "c_pct": 0.8326418002133874,
          "f_pct": 0.0641132030736402,
          "goal_pct": 0.17160714285714285
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A011",
            "food": "Pan de molde Hacendado",
            "grams": 56,
            "note": "2 rebanadas de 28 g",
            "state": "producto"
          },
          {
            "food_id": "A042",
            "food": "Mermelada de melocotón Hacendado",
            "grams": 60,
            "note": "30 g por rebanada",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A011",
            "food": "Pan de molde grueso",
            "grams": 51,
            "note": "1 rebanada",
            "state": "producto"
          },
          {
            "food_id": "A042",
            "food": "Mermelada de fresa Hacendado",
            "grams": 30,
            "note": "30 g",
            "state": "producto"
          }
        ]
      },
      "locked_portion_P01": true,
      "locked_ingredients_P01": [
        "A011",
        "A042",
        "A024"
      ]
    },
    "R019": {
      "id": "R019",
      "code": "REC-019",
      "version": "1.0",
      "name": "Melocotón",
      "type": "FRUTA",
      "status": "ACTIVA",
      "tags": [
        "FRUTA",
        "POSTRE",
        "MELOCOTON"
      ],
      "notes": "Fruta fresca después de comer. Peso comestible orientativo.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 58.5,
          "protein": 1.35,
          "carbs": 14.25,
          "fat": 0.45,
          "p_pct": 0.08126410835214447,
          "c_pct": 0.8577878103837472,
          "f_pct": 0.06094808126410835,
          "goal_pct": 0.03
        },
        "P02": {
          "kcal": 50.7,
          "protein": 1.17,
          "carbs": 12.35,
          "fat": 0.39,
          "p_pct": 0.08126410835214448,
          "c_pct": 0.8577878103837472,
          "f_pct": 0.06094808126410836,
          "goal_pct": 0.03621428571428572
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A043",
            "food": "Melocotón",
            "grams": 150,
            "note": "≈ 1 pieza mediana; peso comestible",
            "state": "crudo"
          }
        ],
        "P02": [
          {
            "food_id": "A043",
            "food": "Melocotón",
            "grams": 130,
            "note": "peso comestible",
            "state": "crudo"
          }
        ]
      }
    },
    "R020": {
      "id": "R020",
      "code": "REC-020",
      "version": "1.0",
      "name": "Plátano",
      "type": "FRUTA",
      "status": "ACTIVA",
      "tags": [
        "FRUTA",
        "POSTRE",
        "PLATANO"
      ],
      "notes": "Fruta fresca después de comer. Peso sin piel.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 106.8,
          "protein": 1.32,
          "carbs": 27.36,
          "fat": 0.36,
          "p_pct": 0.04476093591047813,
          "c_pct": 0.9277721261444558,
          "f_pct": 0.027466937945066123,
          "goal_pct": 0.054769230769230764
        },
        "P02": {
          "kcal": 89,
          "protein": 1.1,
          "carbs": 22.8,
          "fat": 0.3,
          "p_pct": 0.044760935910478125,
          "c_pct": 0.9277721261444557,
          "f_pct": 0.02746693794506612,
          "goal_pct": 0.06357142857142857
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A008",
            "food": "Plátano",
            "grams": 120,
            "note": "≈ 1 plátano mediano; sin piel",
            "state": "crudo"
          }
        ],
        "P02": [
          {
            "food_id": "A008",
            "food": "Plátano",
            "grams": 100,
            "note": "sin piel",
            "state": "crudo"
          }
        ]
      }
    },
    "R021": {
      "id": "R021",
      "code": "REC-021",
      "version": "1.0",
      "name": "Sandía",
      "type": "FRUTA",
      "status": "ACTIVA",
      "tags": [
        "FRUTA",
        "POSTRE",
        "SANDIA"
      ],
      "notes": "Fruta fresca después de comer. Peso de la pulpa.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 75,
          "protein": 1.5,
          "carbs": 19,
          "fat": 0.5,
          "p_pct": 0.06936416184971098,
          "c_pct": 0.8786127167630058,
          "f_pct": 0.05202312138728324,
          "goal_pct": 0.038461538461538464
        },
        "P02": {
          "kcal": 60,
          "protein": 1.2,
          "carbs": 15.2,
          "fat": 0.4,
          "p_pct": 0.06936416184971099,
          "c_pct": 0.8786127167630059,
          "f_pct": 0.052023121387283246,
          "goal_pct": 0.04285714285714286
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A044",
            "food": "Sandía",
            "grams": 250,
            "note": "peso de la pulpa",
            "state": "crudo"
          }
        ],
        "P02": [
          {
            "food_id": "A044",
            "food": "Sandía",
            "grams": 200,
            "note": "peso de la pulpa",
            "state": "crudo"
          }
        ]
      }
    },
    "R022": {
      "id": "R022",
      "code": "REC-022",
      "version": "1.0",
      "name": "Pudin proteico con cereales",
      "type": "MERIENDA",
      "status": "ACTIVA",
      "tags": [
        "PUDIN",
        "PROTEICO",
        "CEREALES",
        "CACAO",
        "MERIENDA",
        "RACION_FIJA"
      ],
      "notes": "Ración fija. No recalcular ingrediente por ingrediente. Mezclar 200 ml de leche desnatada con 30 g de Impact Whey Protein MyProtein sin sabor y 3 g de cacao. Hidratar 2 hojas de gelatina neutra, disolverlas e incorporarlas a la mezcla. Enfriar hasta que cuaje y añadir 20 g de copos de cereales sin azúcares añadidos al servir.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 267,
          "protein": 32.4,
          "carbs": 27.3,
          "fat": 2.9,
          "p_pct": 0.4892412231030577,
          "c_pct": 0.4122310305775764,
          "f_pct": 0.09852774631936578,
          "goal_pct": 0.13692307692307693
        },
        "P02": {
          "kcal": 267,
          "protein": 32.4,
          "carbs": 27.3,
          "fat": 2.9,
          "p_pct": 0.4892412231030577,
          "c_pct": 0.4122310305775764,
          "f_pct": 0.09852774631936578,
          "goal_pct": 0.19071428571428573
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A005",
            "food": "Leche desnatada",
            "grams": 200,
            "note": "200 ml",
            "state": "producto"
          },
          {
            "food_id": "A009",
            "food": "Impact Whey Protein MyProtein sin sabor",
            "grams": 30,
            "note": "",
            "state": "polvo"
          },
          {
            "food_id": "A026",
            "food": "Cacao puro desgrasado en polvo",
            "grams": 3,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A045",
            "food": "Gelatina neutra en hojas",
            "grams": 2,
            "note": "2 hojas",
            "state": "producto"
          },
          {
            "food_id": "A046",
            "food": "Copos de cereales sin azúcares añadidos Mercadona",
            "grams": 20,
            "note": "añadir al servir",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A005",
            "food": "Leche desnatada",
            "grams": 200,
            "note": "200 ml",
            "state": "producto"
          },
          {
            "food_id": "A009",
            "food": "Impact Whey Protein MyProtein sin sabor",
            "grams": 30,
            "note": "",
            "state": "polvo"
          },
          {
            "food_id": "A026",
            "food": "Cacao puro desgrasado en polvo",
            "grams": 3,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A045",
            "food": "Gelatina neutra en hojas",
            "grams": 2,
            "note": "2 hojas",
            "state": "producto"
          },
          {
            "food_id": "A046",
            "food": "Copos de cereales sin azúcares añadidos Mercadona",
            "grams": 20,
            "note": "añadir al servir",
            "state": "producto"
          }
        ]
      },
      "locked_portion_P01": true,
      "locked_portion_P02": true,
      "locked_ingredients_P01": [
        "A005",
        "A009",
        "A026",
        "A045",
        "A046"
      ],
      "locked_ingredients_P02": [
        "A005",
        "A009",
        "A026",
        "A045",
        "A046"
      ]
    },
    "R023": {
      "id": "R023",
      "mix_mode": "joint",
      "code": "REC-023",
      "version": "1.1",
      "name": "Merluza con arroz y verduras asadas",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "MERLUZA",
        "ARROZ",
        "VERDURAS",
        "COMIDA",
        "ALTA_PROTEINA"
      ],
      "notes": "Asar calabacín, pimiento y cebolla con el AOVE medido. Cocinar los lomos de merluza a la plancha, horno o airfryer y servir con el arroz ultracongelado ya preparado. Añadir la salsa de soja al final. Condimentar con ajo, pimienta, perejil y limón. No añadir sal extra.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 599.6999999999999,
          "protein": 47.364999999999995,
          "carbs": 83.545,
          "fat": 8.499999999999998,
          "p_pct": 0.315693004965508,
          "c_pct": 0.5568367380944447,
          "f_pct": 0.1274702569400473,
          "goal_pct": 0.299076923076923
        },
        "P02": {
          "kcal": 445.44000000000005,
          "protein": 35.487,
          "carbs": 61.117000000000004,
          "fat": 6.636,
          "p_pct": 0.31816918456090015,
          "c_pct": 0.5479625229748509,
          "f_pct": 0.1338682924642489,
          "goal_pct": 0.3092142857142857
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A047",
            "food": "Lomos de merluza",
            "grams": 200,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A048",
            "food": "Arroz cocido Hacendado",
            "grams": 250,
            "note": "peso ya cocido",
            "state": "cocido"
          },
          {
            "food_id": "A038",
            "food": "Calabacín",
            "grams": 120,
            "note": "verdura asada",
            "state": "crudo"
          },
          {
            "food_id": "A035",
            "food": "Pimiento",
            "grams": 80,
            "note": "verdura asada",
            "state": "crudo"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 50,
            "note": "verdura asada",
            "state": "crudo"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 5,
            "note": "para las verduras",
            "state": "producto"
          },
          {
            "food_id": "A049",
            "food": "Salsa de soja Hacendado",
            "grams": 25,
            "note": "añadir al final; no añadir sal extra",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A047",
            "food": "Lomos de merluza",
            "grams": 150,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A048",
            "food": "Arroz cocido Hacendado",
            "grams": 180,
            "note": "peso ya cocido",
            "state": "cocido"
          },
          {
            "food_id": "A038",
            "food": "Calabacín",
            "grams": 100,
            "note": "verdura asada",
            "state": "crudo"
          },
          {
            "food_id": "A035",
            "food": "Pimiento",
            "grams": 60,
            "note": "verdura asada",
            "state": "crudo"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 40,
            "note": "verdura asada",
            "state": "crudo"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 4,
            "note": "para las verduras",
            "state": "producto"
          },
          {
            "food_id": "A049",
            "food": "Salsa de soja Hacendado",
            "grams": 19,
            "note": "añadir al final; no añadir sal extra",
            "state": "producto"
          }
        ]
      }
    },
    "R024": {
      "id": "R024",
      "code": "REC-024",
      "version": "2.0",
      "name": "Queso fresco batido 0% con fruta",
      "type": "MERIENDA",
      "status": "ACTIVA",
      "tags": [
        "MERIENDA",
        "QUESO_FRESCO_BATIDO",
        "FRUTA",
        "SIN_CHOCOLATE",
        "SIN_WHEY"
      ],
      "notes": "Persona 1: 250 g de queso fresco batido 0% + 1 melocotón (150 g comestibles) + 1 pieza de otra fruta (150 g orientativos). Canela al gusto. Sin gotas de chocolate y sin bebida de soja. Persona 2: 150 g de queso fresco batido 0% + 120 g de melocotón, también sin chocolate. Los macros de la fruta adicional de Persona 1 son orientativos y cambian según la fruta elegida.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 248.5,
          "protein": 22.1,
          "carbs": 41.75,
          "fat": 1.5,
          "p_pct": 0.32874674600223136,
          "c_pct": 0.6210487169951655,
          "f_pct": 0.0502045370026032,
          "goal_pct": 0.12743589743589745
        },
        "P02": {
          "kcal": 115.8,
          "protein": 13.08,
          "carbs": 16.65,
          "fat": 0.81,
          "p_pct": 0.41454718326598533,
          "c_pct": 0.5276919420014262,
          "f_pct": 0.05776087473258854,
          "goal_pct": 0.08271428571428571
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A050",
            "food": "Queso fresco batido 0% Hacendado",
            "grams": 250,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A043",
            "food": "Melocotón",
            "grams": 150,
            "note": "≈ 1 pieza mediana; peso comestible",
            "state": "crudo"
          },
          {
            "food_id": "A062",
            "food": "Otra fruta",
            "grams": 150,
            "note": "1 pieza aprox.; elegir la fruta disponible",
            "state": "crudo"
          }
        ],
        "P02": [
          {
            "food_id": "A050",
            "food": "Queso fresco batido 0% Hacendado",
            "grams": 150,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A043",
            "food": "Melocotón",
            "grams": 120,
            "note": "peso comestible",
            "state": "crudo"
          }
        ]
      }
    },
    "R025": {
      "id": "R025",
      "mix_mode": "joint",
      "code": "REC-025",
      "version": "1.0",
      "name": "Ensalada de pasta, pollo, huevo y salsa de yogur",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "ENSALADA",
        "PASTA",
        "POLLO",
        "HUEVO",
        "SALSA_YOGUR",
        "COMIDA"
      ],
      "notes": "Receta recuperada. Sin mozzarella y sin aceite añadido. Pasta pesada en seco y pollo pesado ya cocinado. La cantidad de verduras corresponde al total combinado de lechuga, tomate, pepino y cebolla. La salsa de yogur es nuestro yogur griego ligero con especias.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 567.1,
          "protein": 54.24249999999999,
          "carbs": 58.9325,
          "fat": 11.735,
          "p_pct": 0.3886157455916463,
          "c_pct": 0.42221684891145683,
          "f_pct": 0.18916740549689692,
          "goal_pct": 0.29082051282051286
        },
        "P02": {
          "kcal": 451.70000000000005,
          "protein": 43.16,
          "carbs": 44.965,
          "fat": 10.235000000000001,
          "p_pct": 0.38829099333130906,
          "c_pct": 0.4045297617039461,
          "f_pct": 0.2071792449647448,
          "goal_pct": 0.3226428571428572
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A051",
            "food": "Pasta de hélices seca",
            "grams": 60,
            "note": "pesar en seco",
            "state": "seco"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cocinada",
            "grams": 110,
            "note": "peso ya cocinado",
            "state": "cocinado"
          },
          {
            "food_id": "A016",
            "food": "Huevo cocido",
            "grams": 60,
            "note": "1 unidad",
            "state": "cocido"
          },
          {
            "food_id": "A030",
            "food": "Lechuga",
            "grams": 62.5,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A029",
            "food": "Tomate",
            "grams": 62.5,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A052",
            "food": "Pepino",
            "grams": 62.5,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 62.5,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A007",
            "food": "Yogur griego ligero natural Hacendado",
            "grams": 60,
            "note": "salsa de yogur con especias",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A051",
            "food": "Pasta de hélices seca",
            "grams": 45,
            "note": "pesar en seco",
            "state": "seco"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cocinada",
            "grams": 85,
            "note": "peso ya cocinado",
            "state": "cocinado"
          },
          {
            "food_id": "A016",
            "food": "Huevo cocido",
            "grams": 60,
            "note": "1 unidad",
            "state": "cocido"
          },
          {
            "food_id": "A030",
            "food": "Lechuga",
            "grams": 50,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A029",
            "food": "Tomate",
            "grams": 50,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A052",
            "food": "Pepino",
            "grams": 50,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 50,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A007",
            "food": "Yogur griego ligero natural Hacendado",
            "grams": 45,
            "note": "salsa de yogur con especias",
            "state": "producto"
          }
        ]
      }
    },
    "R026": {
      "id": "R026",
      "mix_mode": "joint",
      "code": "REC-026",
      "version": "1.0",
      "name": "Ensalada de pasta, pollo, huevo y salsa de yogur",
      "type": "CENA",
      "status": "ACTIVA",
      "tags": [
        "ENSALADA",
        "PASTA",
        "POLLO",
        "HUEVO",
        "SALSA_YOGUR",
        "CENA"
      ],
      "notes": "Receta recuperada. Sin mozzarella y sin aceite añadido. Pasta pesada en seco y pollo pesado ya cocinado. La cantidad de verduras corresponde al total combinado de lechuga, tomate, pepino y cebolla. La salsa de yogur es nuestro yogur griego ligero con especias.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 567.1,
          "protein": 54.24249999999999,
          "carbs": 58.9325,
          "fat": 11.735,
          "p_pct": 0.3886157455916463,
          "c_pct": 0.42221684891145683,
          "f_pct": 0.18916740549689692,
          "goal_pct": 0.29082051282051286
        },
        "P02": {
          "kcal": 451.70000000000005,
          "protein": 43.16,
          "carbs": 44.965,
          "fat": 10.235000000000001,
          "p_pct": 0.38829099333130906,
          "c_pct": 0.4045297617039461,
          "f_pct": 0.2071792449647448,
          "goal_pct": 0.3226428571428572
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A051",
            "food": "Pasta de hélices seca",
            "grams": 60,
            "note": "pesar en seco",
            "state": "seco"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cocinada",
            "grams": 110,
            "note": "peso ya cocinado",
            "state": "cocinado"
          },
          {
            "food_id": "A016",
            "food": "Huevo cocido",
            "grams": 60,
            "note": "1 unidad",
            "state": "cocido"
          },
          {
            "food_id": "A030",
            "food": "Lechuga",
            "grams": 62.5,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A029",
            "food": "Tomate",
            "grams": 62.5,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A052",
            "food": "Pepino",
            "grams": 62.5,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 62.5,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A007",
            "food": "Yogur griego ligero natural Hacendado",
            "grams": 60,
            "note": "salsa de yogur con especias",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A051",
            "food": "Pasta de hélices seca",
            "grams": 45,
            "note": "pesar en seco",
            "state": "seco"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cocinada",
            "grams": 85,
            "note": "peso ya cocinado",
            "state": "cocinado"
          },
          {
            "food_id": "A016",
            "food": "Huevo cocido",
            "grams": 60,
            "note": "1 unidad",
            "state": "cocido"
          },
          {
            "food_id": "A030",
            "food": "Lechuga",
            "grams": 50,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A029",
            "food": "Tomate",
            "grams": 50,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A052",
            "food": "Pepino",
            "grams": 50,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 50,
            "note": "parte de la mezcla de verduras",
            "state": "crudo"
          },
          {
            "food_id": "A007",
            "food": "Yogur griego ligero natural Hacendado",
            "grams": 45,
            "note": "salsa de yogur con especias",
            "state": "producto"
          }
        ]
      }
    },
    "R028": {
      "id": "R028",
      "mix_mode": "joint",
      "code": "REC-028",
      "version": "1.0",
      "name": "Salmón con arroz, verduras y salsa de soja",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "SALMON",
        "ARROZ",
        "VERDURAS",
        "SALSA_SOJA",
        "COMIDA"
      ],
      "notes": "Versión de REC-016 sustituyendo los tallarines por arroz ultracongelado Hacendado. Persona 1 usa 1 bolsita completa de 167 g; Persona 2 125 g. Preparar el arroz según el envase. Cocinar el salmón y las verduras, mezclar con el arroz y añadir la salsa de soja al final. No añadir aceite ni sal extra.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 583.3199999999999,
          "protein": 35.233999999999995,
          "carbs": 61.23499999999999,
          "fat": 22.061,
          "p_pct": 0.2411532703084228,
          "c_pct": 0.41911280318261535,
          "f_pct": 0.33973392650896184,
          "goal_pct": 0.2991384615384615
        },
        "P02": {
          "kcal": 443.07200000000006,
          "protein": 26.9516,
          "carbs": 45.884600000000006,
          "fat": 16.9468,
          "p_pct": 0.24288050898244065,
          "c_pct": 0.41349956968995155,
          "f_pct": 0.3436199213276079,
          "goal_pct": 0.31648000000000004
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A017",
            "food": "Salmón en lomos",
            "grams": 130,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A048",
            "food": "Arroz ultracongelado Hacendado",
            "grams": 167,
            "note": "peso preparado; Persona 1 = 1 bolsita de 167 g",
            "state": "cocido"
          },
          {
            "food_id": "A035",
            "food": "Pimiento",
            "grams": 80,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A038",
            "food": "Calabacín",
            "grams": 120,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 60,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A049",
            "food": "Salsa de soja Hacendado",
            "grams": 25,
            "note": "añadir al final; no añadir sal",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A017",
            "food": "Salmón en lomos",
            "grams": 100,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A048",
            "food": "Arroz ultracongelado Hacendado",
            "grams": 125,
            "note": "aprox. 3/4 de bolsita",
            "state": "cocido"
          },
          {
            "food_id": "A035",
            "food": "Pimiento",
            "grams": 60,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A038",
            "food": "Calabacín",
            "grams": 90,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 45,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A049",
            "food": "Salsa de soja Hacendado",
            "grams": 19.2,
            "note": "añadir al final; no añadir sal",
            "state": "producto"
          }
        ]
      }
    },
    "R029": {
      "id": "R029",
      "code": "REC-029",
      "version": "1.0",
      "name": "Tostada de pollo, tomate y mozzarella",
      "type": "DESAYUNO",
      "types": [
        "DESAYUNO",
        "CENA"
      ],
      "status": "ACTIVA",
      "tags": [
        "TOSTADA",
        "POLLO",
        "TOMATE",
        "MOZZARELLA",
        "SIN_ACEITE"
      ],
      "notes": "Tostar ligeramente el pan. Poner el tomate natural rallado bien escurrido, añadir el pollo desmenuzado y la mozzarella y gratinar. 0 g de aceite añadido / NO AÑADIR ACEITE. Ración original de Persona 1: 80 g pan, 100 g tomate, 75 g pollo cocinado y 10 g mozzarella.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 388.71666666666664,
          "protein": 33.05,
          "carbs": 48.15,
          "fat": 6.200000000000001,
          "p_pct": 0.34734629532317396,
          "c_pct": 0.5060430898581187,
          "f_pct": 0.14661061481870735,
          "goal_pct": 0.19934188034188033
        },
        "P02": {
          "kcal": 290.89,
          "protein": 24.505,
          "carbs": 36.125,
          "fat": 4.71,
          "p_pct": 0.34403846828823137,
          "c_pct": 0.5071777052402514,
          "f_pct": 0.14878382647151733,
          "goal_pct": 0.20777857142857142
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A027",
            "food": "Pan baguette",
            "grams": 80,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A029",
            "food": "Tomate natural rallado",
            "grams": 100,
            "note": "bien escurrido",
            "state": "crudo"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cocinada",
            "grams": 75,
            "note": "peso ya cocinado",
            "state": "cocinado"
          },
          {
            "food_id": "A053",
            "food": "Mozzarella rallada",
            "grams": 10,
            "note": "",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A027",
            "food": "Pan baguette",
            "grams": 60,
            "note": "",
            "state": "producto"
          },
          {
            "food_id": "A029",
            "food": "Tomate natural rallado",
            "grams": 75,
            "note": "bien escurrido",
            "state": "crudo"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cocinada",
            "grams": 55,
            "note": "peso ya cocinado",
            "state": "cocinado"
          },
          {
            "food_id": "A053",
            "food": "Mozzarella rallada",
            "grams": 8,
            "note": "",
            "state": "producto"
          }
        ]
      }
    },
    "R030": {
      "id": "R030",
      "mix_mode": "joint",
      "code": "REC-030",
      "version": "1.1",
      "name": "Albóndigas de pollo en salsa de tomate y pimientos con patata",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "ALBONDIGAS",
        "POLLO",
        "TOMATE",
        "PIMIENTOS",
        "PATATA",
        "COMIDA_COMPARTIDA"
      ],
      "notes": "Preparación conjunta Persona 1+Persona 2: picar 350 g de pechuga de pollo cruda y formar las albóndigas. Cocinar las albóndigas en air fryer durante 15 minutos a 190 °C. Preparar la salsa con 100 g de cebolla, 70 g de pimiento verde, 70 g de pimiento rojo, 200 g de salsa de tomate datterino con albahaca, 100 ml de caldo de pollo Hacendado y 5 g de AOVE. Triturar la salsa y terminar de cocinar las albóndigas dentro. Patata al microondas: Persona 1 400 g + 3 g AOVE spray; Persona 2 300 g + 2 g AOVE spray. Una vez cocinadas albóndigas+salsa, pesar el conjunto y repartir aproximadamente 57 % para Persona 1 y 43 % para Persona 2.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 668.279,
          "protein": 56.9516,
          "carbs": 84.42739999999999,
          "fat": 9.8125,
          "p_pct": 0.3484191955535741,
          "c_pct": 0.5165109810906071,
          "f_pct": 0.13506982335581885,
          "goal_pct": 0.33949179487179487
        },
        "P02": {
          "kcal": 500.42100000000005,
          "protein": 42.928399999999996,
          "carbs": 63.3926,
          "fat": 7.1375,
          "p_pct": 0.3507784642758285,
          "c_pct": 0.5179964516369557,
          "f_pct": 0.13122508408721578,
          "goal_pct": 0.354065
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cruda picada",
            "grams": 199.5,
            "note": "57 % del lote de albóndigas",
            "state": "crudo"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 57,
            "note": "57 % de la salsa",
            "state": "crudo"
          },
          {
            "food_id": "A055",
            "food": "Pimiento verde",
            "grams": 39.9,
            "note": "57 % de la salsa",
            "state": "crudo"
          },
          {
            "food_id": "A056",
            "food": "Pimiento rojo",
            "grams": 39.9,
            "note": "57 % de la salsa",
            "state": "crudo"
          },
          {
            "food_id": "A054",
            "food": "Salsa de tomate datterino con albahaca",
            "grams": 114,
            "note": "57 % de la salsa",
            "state": "producto"
          },
          {
            "food_id": "A006",
            "food": "AOVE total",
            "grams": 5.85,
            "note": "2,85 g salsa + 3 g spray patata",
            "state": "producto"
          },
          {
            "food_id": "A002",
            "food": "Patata",
            "grams": 400,
            "note": "peso crudo; microondas",
            "state": "crudo"
          },
          {
            "food_id": "A058",
            "food": "Caldo de pollo Hacendado",
            "grams": 57,
            "note": "parte proporcional de los 100 ml del lote",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cruda picada",
            "grams": 150.5,
            "note": "43 % del lote de albóndigas",
            "state": "crudo"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 43,
            "note": "43 % de la salsa",
            "state": "crudo"
          },
          {
            "food_id": "A055",
            "food": "Pimiento verde",
            "grams": 30.1,
            "note": "43 % de la salsa",
            "state": "crudo"
          },
          {
            "food_id": "A056",
            "food": "Pimiento rojo",
            "grams": 30.1,
            "note": "43 % de la salsa",
            "state": "crudo"
          },
          {
            "food_id": "A054",
            "food": "Salsa de tomate datterino con albahaca",
            "grams": 86,
            "note": "43 % de la salsa",
            "state": "producto"
          },
          {
            "food_id": "A006",
            "food": "AOVE total",
            "grams": 4.15,
            "note": "2,15 g salsa + 2 g spray patata",
            "state": "producto"
          },
          {
            "food_id": "A002",
            "food": "Patata",
            "grams": 300,
            "note": "peso crudo; microondas",
            "state": "crudo"
          },
          {
            "food_id": "A058",
            "food": "Caldo de pollo Hacendado",
            "grams": 43,
            "note": "parte proporcional de los 100 ml del lote",
            "state": "producto"
          }
        ]
      }
    },
    "R031": {
      "id": "R031",
      "mix_mode": "joint",
      "code": "REC-031",
      "version": "1.0",
      "name": "Ensalada de ñoquis crujientes, pollo, huevo y salsa de yogur",
      "type": "COMIDA",
      "types": [
        "COMIDA",
        "CENA"
      ],
      "status": "ACTIVA",
      "tags": [
        "ENSALADA",
        "ÑOQUIS",
        "POLLO",
        "HUEVO",
        "SALSA_YOGUR",
        "AIRFRYER"
      ],
      "notes": "Preparar los ñoquis en air fryer a 180 °C durante unos 5–8 min, moviéndolos a mitad. 0 g de aceite añadido. Mezclar con pollo cocinado, huevo cocido, lechuga, tomate, pepino y cebolla, y terminar con nuestra salsa de yogur.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 568,
          "protein": 52.067499999999995,
          "carbs": 62.732499999999995,
          "fat": 11.334999999999999,
          "p_pct": 0.3711055477847171,
          "c_pct": 0.44711919674278133,
          "f_pct": 0.18177525547250162,
          "goal_pct": 0.29128205128205126
        },
        "P02": {
          "kcal": 454.55000000000007,
          "protein": 41.584999999999994,
          "carbs": 48.285000000000004,
          "fat": 9.940000000000001,
          "p_pct": 0.37051721833652596,
          "c_pct": 0.4302133915445271,
          "f_pct": 0.19926939011894684,
          "goal_pct": 0.3246785714285715
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A057",
            "food": "Ñoquis de patata Hacendado",
            "grams": 125,
            "note": "air fryer 180 °C, 5–8 min",
            "state": "producto"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cocinada",
            "grams": 110,
            "note": "peso ya cocinado",
            "state": "cocinado"
          },
          {
            "food_id": "A016",
            "food": "Huevo cocido",
            "grams": 60,
            "note": "1 unidad",
            "state": "cocido"
          },
          {
            "food_id": "A030",
            "food": "Lechuga",
            "grams": 62.5,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A029",
            "food": "Tomate",
            "grams": 62.5,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A052",
            "food": "Pepino",
            "grams": 62.5,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 62.5,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A007",
            "food": "Yogur griego ligero natural Hacendado",
            "grams": 60,
            "note": "salsa de yogur",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A057",
            "food": "Ñoquis de patata Hacendado",
            "grams": 95,
            "note": "air fryer 180 °C, 5–8 min",
            "state": "producto"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cocinada",
            "grams": 85,
            "note": "peso ya cocinado",
            "state": "cocinado"
          },
          {
            "food_id": "A016",
            "food": "Huevo cocido",
            "grams": 60,
            "note": "1 unidad",
            "state": "cocido"
          },
          {
            "food_id": "A030",
            "food": "Lechuga",
            "grams": 50,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A029",
            "food": "Tomate",
            "grams": 50,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A052",
            "food": "Pepino",
            "grams": 50,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 50,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A007",
            "food": "Yogur griego ligero natural Hacendado",
            "grams": 45,
            "note": "salsa de yogur",
            "state": "producto"
          }
        ]
      }
    },
    "R034": {
      "id": "R034",
      "code": "REC-034",
      "version": "1.1",
      "name": "Hamburguesa crujiente de pollo con Havarti y salsa de yogur",
      "type": "CENA",
      "status": "ACTIVA",
      "tags": [
        "HAMBURGUESA",
        "POLLO",
        "CRUJIENTE",
        "HAVARTI",
        "SALSA_YOGUR",
        "AIRFRYER",
        "MERCADONA"
      ],
      "notes": "Sin huevo y 0 g de aceite añadido / NO AÑADIR ACEITE. Picar o triturar la pechuga, formar la hamburguesa, cubrir con el preparado crujiente y cocinar en air fryer. Montar con cebolla, 1 loncha de Havarti light y 30 g de nuestra salsa de yogur.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 469.02,
          "protein": 45.322,
          "carbs": 42.601,
          "fat": 11.681000000000001,
          "p_pct": 0.3968469050240685,
          "c_pct": 0.3730213803656136,
          "f_pct": 0.2301317146103178,
          "goal_pct": 0.24052307692307692
        },
        "P02": {
          "kcal": 469.02,
          "protein": 45.322,
          "carbs": 42.601,
          "fat": 11.681000000000001,
          "p_pct": 0.3968469050240685,
          "c_pct": 0.3730213803656136,
          "f_pct": 0.2301317146103178,
          "goal_pct": 0.3350142857142857
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A060",
            "food": "Pan de cristal redondo 100% natural",
            "grams": 60,
            "note": "1 unidad",
            "state": "producto"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cruda",
            "grams": 100,
            "note": "picar y formar la hamburguesa",
            "state": "crudo"
          },
          {
            "food_id": "A061",
            "food": "Preparado crujiente Hacendado",
            "grams": 15,
            "note": "para el rebozado",
            "state": "producto"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 30,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A063",
            "food": "Salsa de yogur casera",
            "grams": 30,
            "note": "usar la salsa reutilizable ya preparada",
            "state": "preparado"
          },
          {
            "food_id": "A013",
            "food": "Queso Havarti light",
            "grams": 25,
            "note": "1 loncha",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A060",
            "food": "Pan de cristal redondo 100% natural",
            "grams": 60,
            "note": "1 unidad",
            "state": "producto"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cruda",
            "grams": 100,
            "note": "picar y formar la hamburguesa",
            "state": "crudo"
          },
          {
            "food_id": "A061",
            "food": "Preparado crujiente Hacendado",
            "grams": 15,
            "note": "para el rebozado",
            "state": "producto"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 30,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A063",
            "food": "Salsa de yogur casera",
            "grams": 30,
            "note": "usar la salsa reutilizable ya preparada",
            "state": "preparado"
          },
          {
            "food_id": "A013",
            "food": "Queso Havarti light",
            "grams": 25,
            "note": "1 loncha",
            "state": "producto"
          }
        ]
      },
      "calculation_mode": "INGREDIENT_SUM"
    },
    "R035": {
      "id": "R035",
      "mix_mode": "joint",
      "code": "REC-035",
      "version": "1.0",
      "name": "Solomillo de pavo con arroz y pisto",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "PAVO",
        "ARROZ",
        "PISTO",
        "COMIDA",
        "COCINA_COMPARTIDA",
        "MERCADONA",
        "SIN_ACEITE"
      ],
      "notes": "0 g de aceite añadido / NO AÑADIR ACEITE. Persona 1: 180 g de solomillo de pavo, 167 g de arroz ultracongelado Hacendado (1 bolsita) y 150 g de pisto/fritada Hacendado. Persona 2: 140 g de solomillo de pavo, 125 g de arroz ultracongelado Hacendado y 120 g de pisto/fritada Hacendado.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 519,
          "protein": 46,
          "carbs": 62,
          "fat": 9.8,
          "p_pct": 0.3602,
          "c_pct": 0.4855,
          "f_pct": 0.1543,
          "goal_pct": 0.26615384615384613
        },
        "P02": {
          "kcal": 401,
          "protein": 35.5,
          "carbs": 47.5,
          "fat": 7.7,
          "p_pct": 0.36,
          "c_pct": 0.4817,
          "f_pct": 0.1583,
          "goal_pct": 0.2864285714285714
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A064",
            "food": "Solomillo de pavo",
            "grams": 180,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A048",
            "food": "Arroz ultracongelado Hacendado",
            "grams": 167,
            "note": "1 bolsita",
            "state": "cocido"
          },
          {
            "food_id": "A020",
            "food": "Fritada pisto Hacendado",
            "grams": 150,
            "note": "",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A064",
            "food": "Solomillo de pavo",
            "grams": 140,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A048",
            "food": "Arroz ultracongelado Hacendado",
            "grams": 125,
            "note": "",
            "state": "cocido"
          },
          {
            "food_id": "A020",
            "food": "Fritada pisto Hacendado",
            "grams": 120,
            "note": "",
            "state": "producto"
          }
        ]
      }
    },
    "R036": {
      "id": "R036",
      "mix_mode": "joint",
      "code": "REC-036",
      "version": "1.0",
      "name": "Merluza con arroz y salsa de tomate",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "MERLUZA",
        "ARROZ",
        "SALSA_TOMATE",
        "PIMIENTOS",
        "COMIDA",
        "COCINA_COMPARTIDA"
      ],
      "notes": "Preparación conjunta de la salsa: 100 g de cebolla, 70 g de pimiento verde, 70 g de pimiento rojo, 200 g de salsa de tomate datterino con albahaca Hacendado, 100 ml de caldo de pollo Hacendado y 5 g de AOVE. Triturar la salsa y cocinar en ella los lomos de merluza durante unos 5–7 min a fuego medio-bajo. Persona 1: 200 g de merluza + 167 g de arroz ultracongelado Hacendado (1 bolsita) + aproximadamente 55 % de la salsa. Persona 2: 150 g de merluza + 125 g de arroz + aproximadamente 45 % de la salsa. Sin aceite adicional aparte de los 5 g usados en la salsa.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 482.255,
          "protein": 43.2755,
          "carbs": 62.611,
          "fat": 6.3785,
          "p_pct": 0.359914960417089,
          "c_pct": 0.5207250196225199,
          "f_pct": 0.11936001996039111,
          "goal_pct": 0.2473102564102564
        },
        "P02": {
          "kcal": 368.865,
          "protein": 32.6385,
          "carbs": 47.969,
          "fat": 5.0475,
          "p_pct": 0.35490373310317175,
          "c_pct": 0.521604153782375,
          "f_pct": 0.12349211311445327,
          "goal_pct": 0.263475
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A047",
            "food": "Lomos de merluza",
            "grams": 200,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A048",
            "food": "Arroz ultracongelado Hacendado",
            "grams": 167,
            "note": "1 bolsita",
            "state": "cocido"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 55,
            "note": "55 % de la salsa",
            "state": "crudo"
          },
          {
            "food_id": "A055",
            "food": "Pimiento verde",
            "grams": 38.5,
            "note": "55 % de la salsa",
            "state": "crudo"
          },
          {
            "food_id": "A056",
            "food": "Pimiento rojo",
            "grams": 38.5,
            "note": "55 % de la salsa",
            "state": "crudo"
          },
          {
            "food_id": "A054",
            "food": "Salsa de tomate datterino con albahaca",
            "grams": 110,
            "note": "55 % de la salsa",
            "state": "producto"
          },
          {
            "food_id": "A058",
            "food": "Caldo de pollo Hacendado",
            "grams": 55,
            "note": "55 % de los 100 ml del lote",
            "state": "producto"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 2.75,
            "note": "55 % de los 5 g del lote; no añadir más aceite",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A047",
            "food": "Lomos de merluza",
            "grams": 150,
            "note": "",
            "state": "crudo"
          },
          {
            "food_id": "A048",
            "food": "Arroz ultracongelado Hacendado",
            "grams": 125,
            "note": "",
            "state": "cocido"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 45,
            "note": "45 % de la salsa",
            "state": "crudo"
          },
          {
            "food_id": "A055",
            "food": "Pimiento verde",
            "grams": 31.5,
            "note": "45 % de la salsa",
            "state": "crudo"
          },
          {
            "food_id": "A056",
            "food": "Pimiento rojo",
            "grams": 31.5,
            "note": "45 % de la salsa",
            "state": "crudo"
          },
          {
            "food_id": "A054",
            "food": "Salsa de tomate datterino con albahaca",
            "grams": 90,
            "note": "45 % de la salsa",
            "state": "producto"
          },
          {
            "food_id": "A058",
            "food": "Caldo de pollo Hacendado",
            "grams": 45,
            "note": "45 % de los 100 ml del lote",
            "state": "producto"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 2.25,
            "note": "45 % de los 5 g del lote; no añadir más aceite",
            "state": "producto"
          }
        ]
      }
    },
    "R037": {
      "id": "R037",
      "code": "REC-037",
      "version": "1.0",
      "name": "Pizza de avena con pollo y mozzarella",
      "type": "CENA",
      "status": "ACTIVA",
      "tags": [
        "PIZZA",
        "AVENA",
        "POLLO",
        "MOZZARELLA",
        "CENA",
        "ALTA_PROTEINA",
        "MERCADONA",
        "SIN_ACEITE"
      ],
      "notes": "Pizza individual para Persona 1 y Persona 2. La base es 1 tortilla de avena Hacendado de 60 g y queda BLOQUEADA: no se escala ni se fracciona. Prehornear la tortilla 2–3 min para que quede firme; añadir una capa fina de tomate, el pollo ya cocinado y la mozzarella; hornear/gratinar hasta fundir. 0 g de aceite añadido / NO AÑADIR ACEITE.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 460.6,
          "protein": 47.05,
          "carbs": 29.5,
          "fat": 15.25,
          "p_pct": 0.42439959409178035,
          "c_pct": 0.26609538843161573,
          "f_pct": 0.3095050174766039,
          "goal_pct": 0.23620512820512818
        },
        "P02": {
          "kcal": 409.6,
          "protein": 39.725,
          "carbs": 28.9,
          "fat": 13.305,
          "p_pct": 0.4030488655531459,
          "c_pct": 0.29321868381336474,
          "f_pct": 0.30373245063348936,
          "goal_pct": 0.2925714285714286
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A021",
            "food": "Tortilla de avena 51% Hacendado",
            "grams": 60,
            "note": "1 tortilla completa de 60 g · BASE BLOQUEADA",
            "state": "producto"
          },
          {
            "food_id": "A066",
            "food": "Tomate frito con aceite de oliva",
            "grams": 50,
            "note": "capa fina para evitar humedecer la base",
            "state": "producto"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cocinada",
            "grams": 100,
            "note": "peso ya cocinado; repartir sobre la pizza",
            "state": "cocinado"
          },
          {
            "food_id": "A053",
            "food": "Mozzarella rallada",
            "grams": 30,
            "note": "",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A021",
            "food": "Tortilla de avena 51% Hacendado",
            "grams": 60,
            "note": "1 tortilla completa de 60 g · BASE BLOQUEADA",
            "state": "producto"
          },
          {
            "food_id": "A066",
            "food": "Tomate frito con aceite de oliva",
            "grams": 45,
            "note": "capa fina para evitar humedecer la base",
            "state": "producto"
          },
          {
            "food_id": "A001",
            "food": "Pechuga de pollo cocinada",
            "grams": 80,
            "note": "peso ya cocinado; repartir sobre la pizza",
            "state": "cocinado"
          },
          {
            "food_id": "A053",
            "food": "Mozzarella rallada",
            "grams": 25,
            "note": "",
            "state": "producto"
          }
        ]
      },
      "locked_food_ids": [
        "A021"
      ],
      "hard_locked_food_ids": [
        "A021"
      ],
      "calculation_mode": "INGREDIENT_SUM"
    },
    "R038": {
      "id": "R038",
      "code": "REC-038",
      "version": "1.0",
      "name": "Pizza de avena con jamón cocido y mozzarella",
      "type": "CENA",
      "status": "ACTIVA",
      "tags": [
        "PIZZA",
        "AVENA",
        "JAMON_COCIDO",
        "MOZZARELLA",
        "CENA",
        "ALTA_PROTEINA",
        "MERCADONA",
        "SIN_ACEITE"
      ],
      "notes": "Pizza individual para Persona 1 y Persona 2. La base es 1 tortilla de avena Hacendado de 60 g y queda BLOQUEADA: no se escala ni se fracciona. Prehornear la tortilla 2–3 min para que quede firme; añadir una capa fina de tomate, repartir el jamón sin amontonarlo y terminar con mozzarella; hornear/gratinar hasta fundir. 0 g de aceite añadido / NO AÑADIR ACEITE.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 428.2,
          "protein": 40.75,
          "carbs": 30.67,
          "fat": 14.9,
          "p_pct": 0.38829863261708514,
          "c_pct": 0.29224832054885896,
          "f_pct": 0.31945304683405595,
          "goal_pct": 0.21958974358974356
        },
        "P02": {
          "kcal": 379.6,
          "protein": 33.925,
          "carbs": 29.8,
          "fat": 12.925,
          "p_pct": 0.36554650144790896,
          "c_pct": 0.3210990639100276,
          "f_pct": 0.3133544346420635,
          "goal_pct": 0.2711428571428572
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A021",
            "food": "Tortilla de avena 51% Hacendado",
            "grams": 60,
            "note": "1 tortilla completa de 60 g · BASE BLOQUEADA",
            "state": "producto"
          },
          {
            "food_id": "A066",
            "food": "Tomate frito con aceite de oliva",
            "grams": 50,
            "note": "capa fina para evitar humedecer la base",
            "state": "producto"
          },
          {
            "food_id": "A065",
            "food": "Jamón cocido extra 92%",
            "grams": 130,
            "note": "repartir bien para no cargar el centro",
            "state": "producto"
          },
          {
            "food_id": "A053",
            "food": "Mozzarella rallada",
            "grams": 30,
            "note": "",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A021",
            "food": "Tortilla de avena 51% Hacendado",
            "grams": 60,
            "note": "1 tortilla completa de 60 g · BASE BLOQUEADA",
            "state": "producto"
          },
          {
            "food_id": "A066",
            "food": "Tomate frito con aceite de oliva",
            "grams": 45,
            "note": "capa fina para evitar humedecer la base",
            "state": "producto"
          },
          {
            "food_id": "A065",
            "food": "Jamón cocido extra 92%",
            "grams": 100,
            "note": "repartir bien para no cargar el centro",
            "state": "producto"
          },
          {
            "food_id": "A053",
            "food": "Mozzarella rallada",
            "grams": 25,
            "note": "",
            "state": "producto"
          }
        ]
      },
      "locked_food_ids": [
        "A021"
      ],
      "hard_locked_food_ids": [
        "A021"
      ],
      "calculation_mode": "INGREDIENT_SUM"
    },
    "R039": {
      "id": "R039",
      "code": "REC-039",
      "version": "1.0",
      "name": "Napolitana crujiente de chocolate 85%",
      "type": "MERIENDA",
      "status": "ACTIVA",
      "tags": [
        "MERIENDA",
        "CHOCOLATE",
        "AIR_FRYER",
        "RAPIDA",
        "RACION_FIJA"
      ],
      "notes": "Ración individual para Persona 1 y Persona 2. Batir 35 g de huevo y humedecer las 2 hojas de papel de arroz. Colocar 2 onzas de chocolate negro 85% (16 g) en el centro, cerrar formando una napolitana y cocinar en Air Fryer 9 minutos a 180 °C. Sin aceite añadido. Los tres ingredientes son cantidades fijas y no se escalan.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 211.01999999999998,
          "protein": 5.795,
          "carbs": 20.55,
          "fat": 11.031666666655,
          "p_pct": 0.11325825128874939,
          "c_pct": 0.4016319351136842,
          "f_pct": 0.4851098135975665,
          "goal_pct": 0.1082153846153846
        },
        "P02": {
          "kcal": 211.01999999999998,
          "protein": 5.795,
          "carbs": 20.55,
          "fat": 11.031666666655,
          "p_pct": 0.11325825128874939,
          "c_pct": 0.4016319351136842,
          "f_pct": 0.4851098135975665,
          "goal_pct": 0.1507285714285714
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A068",
            "food": "Papel de arroz",
            "grams": 20,
            "note": "2 hojas aprox. · cantidad fija",
            "state": "producto"
          },
          {
            "food_id": "A016",
            "food": "Huevo entero",
            "grams": 35,
            "note": "batido · cantidad fija",
            "state": "crudo"
          },
          {
            "food_id": "A067",
            "food": "Chocolate negro 85%",
            "grams": 16,
            "note": "2 onzas de 8 g · cantidad fija",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A068",
            "food": "Papel de arroz",
            "grams": 20,
            "note": "2 hojas aprox. · cantidad fija",
            "state": "producto"
          },
          {
            "food_id": "A016",
            "food": "Huevo entero",
            "grams": 35,
            "note": "batido · cantidad fija",
            "state": "crudo"
          },
          {
            "food_id": "A067",
            "food": "Chocolate negro 85%",
            "grams": 16,
            "note": "2 onzas de 8 g · cantidad fija",
            "state": "producto"
          }
        ]
      },
      "locked_portion_P01": true,
      "locked_portion_P02": true,
      "calculation_mode": "INGREDIENT_SUM"
    },
    "R041": {
      "id": "R041",
      "code": "REC-041",
      "version": "1.0",
      "name": "Tostadas de espelta con margarina light + café descafeinado",
      "type": "DESAYUNO",
      "status": "ACTIVA",
      "available_for": [
        "P02"
      ],
      "tags": [
        "DESAYUNO",
        "P02",
        "ESPELTA",
        "CAFE",
        "RACION_FIJA"
      ],
      "notes": "Desayuno habitual de Persona 2. Tostar 2 rebanadas de pan de espelta (74 g en total), untar 18 g de margarina light entre ambas y acompañar con café soluble descafeinado Nescafé preparado con 260 ml de leche desnatada. La receta ya incluye ese café con leche; el contador de cafés debe usarse solo para cafés adicionales.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 335.35999999999996,
          "protein": 17.532,
          "carbs": 38.982,
          "fat": 10.754,
          "p_pct": 0.21722080770160018,
          "c_pct": 0.48298548515992346,
          "f_pct": 0.2997937071384764,
          "goal_pct": 0.17197948717948716
        },
        "P02": {
          "kcal": 335.35999999999996,
          "protein": 17.532,
          "carbs": 38.982,
          "fat": 10.754,
          "p_pct": 0.21722080770160018,
          "c_pct": 0.48298548515992346,
          "f_pct": 0.2997937071384764,
          "goal_pct": 0.2395428571428571
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A069",
            "food": "Pan de molde integral de espelta",
            "grams": 74,
            "note": "2 rebanadas · peso real",
            "state": "producto"
          },
          {
            "food_id": "A070",
            "food": "Margarina light",
            "grams": 18,
            "note": "repartida entre las 2 tostadas",
            "state": "producto"
          },
          {
            "food_id": "A071",
            "food": "Leche desnatada",
            "grams": 260,
            "note": "260 ml para el café",
            "state": "producto"
          },
          {
            "food_id": "A072",
            "food": "Café soluble descafeinado Nescafé",
            "grams": 2,
            "note": "1 cucharadita aprox.",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A069",
            "food": "Pan de molde integral de espelta",
            "grams": 74,
            "note": "2 rebanadas · peso real",
            "state": "producto"
          },
          {
            "food_id": "A070",
            "food": "Margarina light",
            "grams": 18,
            "note": "repartida entre las 2 tostadas",
            "state": "producto"
          },
          {
            "food_id": "A071",
            "food": "Leche desnatada",
            "grams": 260,
            "note": "260 ml para el café",
            "state": "producto"
          },
          {
            "food_id": "A072",
            "food": "Café soluble descafeinado Nescafé",
            "grams": 2,
            "note": "1 cucharadita aprox.",
            "state": "producto"
          }
        ]
      },
      "locked_portion_P01": true,
      "locked_portion_P02": true,
      "calculation_mode": "INGREDIENT_SUM"
    },
    "R042": {
      "id": "R042",
      "mix_mode": "joint",
      "code": "REC-042",
      "version": "1.0",
      "name": "Pasta con merluza, verduras asadas y salsa de soja",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "MERLUZA",
        "PASTA",
        "VERDURAS_ASADAS",
        "SALSA_SOJA",
        "COMIDA",
        "COCINA_COMPARTIDA",
        "MERCADONA",
        "SIN_ACEITE"
      ],
      "notes": "Usar 1 bolsa completa (450 g) de salteado de verduras asadas para los dos y 30 g de salsa de soja en total. La verdura y la salsa de soja quedan fijas; Nutriplan ajusta automáticamente la pasta y la merluza según los objetivos nutricionales. Cocer la pasta aparte. Preparar las verduras según el envase, cocinar la merluza en trozos y mezclar al final con la pasta y la salsa de soja. Ajo en polvo y pimienta al gusto. No añadir sal extra ni aceite.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 577.02,
          "protein": 52.141,
          "carbs": 78.67099999999999,
          "fat": 3.535,
          "p_pct": 0.3757483384768936,
          "c_pct": 0.5669338435456875,
          "f_pct": 0.057317817977418785,
          "goal_pct": 0.2959076923076923
        },
        "P02": {
          "kcal": 438.68,
          "protein": 39.349,
          "carbs": 60.019,
          "fat": 2.665,
          "p_pct": 0.3734568413859539,
          "c_pct": 0.5696334382867054,
          "f_pct": 0.05690972032734063,
          "goal_pct": 0.31334285714285715
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A047",
            "food": "Lomos de merluza",
            "grams": 200,
            "note": "cantidad base; se ajusta automáticamente",
            "state": "crudo"
          },
          {
            "food_id": "A051",
            "food": "Pasta de hélices seca",
            "grams": 80,
            "note": "pesar en seco; cantidad base ajustable",
            "state": "seco"
          },
          {
            "food_id": "A019",
            "food": "Salteado de verduras asadas ultracongeladas",
            "grams": 250,
            "note": "parte de la bolsa completa de 450 g",
            "state": "producto"
          },
          {
            "food_id": "A049",
            "food": "Salsa de soja Hacendado",
            "grams": 17,
            "note": "parte de los 30 g totales; añadir al final",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A047",
            "food": "Lomos de merluza",
            "grams": 150,
            "note": "cantidad base; se ajusta automáticamente",
            "state": "crudo"
          },
          {
            "food_id": "A051",
            "food": "Pasta de hélices seca",
            "grams": 60,
            "note": "pesar en seco; cantidad base ajustable",
            "state": "seco"
          },
          {
            "food_id": "A019",
            "food": "Salteado de verduras asadas ultracongeladas",
            "grams": 200,
            "note": "parte de la bolsa completa de 450 g",
            "state": "producto"
          },
          {
            "food_id": "A049",
            "food": "Salsa de soja Hacendado",
            "grams": 13,
            "note": "parte de los 30 g totales; añadir al final",
            "state": "producto"
          }
        ]
      },
      "locked_food_ids": [
        "A019",
        "A049"
      ],
      "hard_locked_food_ids": [
        "A019",
        "A049"
      ],
      "calculation_mode": "INGREDIENT_SUM"
    },
    "R043": {
      "id": "R043",
      "mix_mode": "joint",
      "code": "REC-043",
      "version": "1.0",
      "name": "Pasta con solomillo de pavo, verduras asadas y salsa de soja",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "PAVO",
        "PASTA",
        "VERDURAS_ASADAS",
        "SALSA_SOJA",
        "COMIDA",
        "COCINA_COMPARTIDA",
        "MERCADONA",
        "SIN_ACEITE"
      ],
      "notes": "Usar 1 bolsa completa (450 g) de salteado de verduras asadas para los dos y 30 g de salsa de soja en total. La verdura y la salsa de soja quedan fijas; Nutriplan ajusta automáticamente la pasta y el solomillo de pavo según los objetivos nutricionales. Cocer la pasta aparte. Cortar el pavo en dados o tiras, dorarlo, preparar las verduras según el envase y mezclar al final con la pasta y la salsa de soja. Ajo en polvo, pimienta y pimentón al gusto. No añadir sal extra ni aceite.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 580.62,
          "protein": 55.741,
          "carbs": 80.11099999999999,
          "fat": 1.5350000000000001,
          "p_pct": 0.4001342371007658,
          "c_pct": 0.5750731753714401,
          "f_pct": 0.024792587527794084,
          "goal_pct": 0.29775384615384615
        },
        "P02": {
          "kcal": 445.97999999999996,
          "protein": 43.148999999999994,
          "carbs": 61.138999999999996,
          "fat": 1.1649999999999998,
          "p_pct": 0.40360399123555724,
          "c_pct": 0.5718775503522848,
          "f_pct": 0.024518458412157974,
          "goal_pct": 0.3185571428571428
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A064",
            "food": "Solomillo de pavo",
            "grams": 180,
            "note": "cantidad base; se ajusta automáticamente",
            "state": "crudo"
          },
          {
            "food_id": "A051",
            "food": "Pasta de hélices seca",
            "grams": 80,
            "note": "pesar en seco; cantidad base ajustable",
            "state": "seco"
          },
          {
            "food_id": "A019",
            "food": "Salteado de verduras asadas ultracongeladas",
            "grams": 250,
            "note": "parte de la bolsa completa de 450 g",
            "state": "producto"
          },
          {
            "food_id": "A049",
            "food": "Salsa de soja Hacendado",
            "grams": 17,
            "note": "parte de los 30 g totales; añadir al final",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A064",
            "food": "Solomillo de pavo",
            "grams": 140,
            "note": "cantidad base; se ajusta automáticamente",
            "state": "crudo"
          },
          {
            "food_id": "A051",
            "food": "Pasta de hélices seca",
            "grams": 60,
            "note": "pesar en seco; cantidad base ajustable",
            "state": "seco"
          },
          {
            "food_id": "A019",
            "food": "Salteado de verduras asadas ultracongeladas",
            "grams": 200,
            "note": "parte de la bolsa completa de 450 g",
            "state": "producto"
          },
          {
            "food_id": "A049",
            "food": "Salsa de soja Hacendado",
            "grams": 13,
            "note": "parte de los 30 g totales; añadir al final",
            "state": "producto"
          }
        ]
      },
      "locked_food_ids": [
        "A019",
        "A049"
      ],
      "hard_locked_food_ids": [
        "A019",
        "A049"
      ],
      "calculation_mode": "INGREDIENT_SUM"
    },
    "R044": {
      "id": "R044",
      "mix_mode": "joint",
      "code": "REC-044",
      "version": "1.1",
      "name": "Patatas al microondas con huevo a la plancha y jamón serrano",
      "type": "COMIDA",
      "types": [
        "COMIDA",
        "CENA"
      ],
      "status": "ACTIVA",
      "tags": [
        "PATATA",
        "HUEVO",
        "JAMON_SERRANO",
        "COMIDA",
        "CENA",
        "RAPIDA",
        "MICROONDAS",
        "ALTA_PROTEINA",
        "COCINA_COMPARTIDA",
        "REPARTO_PORCENTUAL"
      ],
      "notes": "RECETA CONJUNTA PARA DOS CON REPARTO PORCENTUAL. Preparar todas las patatas de la cantidad indicada en «Ingredientes · mezcla completa» (pesadas peladas y crudas antes de cocinarlas al microondas). Cocinar los huevos a la plancha en sartén antiadherente, sin aceite añadido o con un poco de spray no contabilizado; trocearlos. Retirar el tocino/grasa blanca visible del jamón y pesarlo después de retirarlo; cortarlo en trozos. Juntar las patatas cocidas, el huevo y el jamón, mezclar para repartir los tres ingredientes proporcionalmente, pesar el total preparado y servir los porcentajes de Jorge y Eva indicados por Nutriplan, que se recalculan según los objetivos del día. Cantidades base de todo el lote antes de ajustes: 677 g de patata cruda, 120 g de huevo (2 huevos de unos 60 g) y 110 g de jamón serrano. La patata se ajusta automáticamente; el total de huevo y jamón sigue fijado como en la receta original. No añadir sal extra. Para no infravalorar calorías, se mantienen los valores completos de la etiqueta del jamón aunque se retire la grasa visible.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 500.03000000000003,
          "protein": 33.5,
          "carbs": 63.325,
          "fat": 12.97499999998,
          "p_pct": 0.2658334573229139,
          "c_pct": 0.50250458761115,
          "f_pct": 0.231661955065936,
          "goal_pct": 0.256425641025641
        },
        "P02": {
          "kcal": 449.84000000000003,
          "protein": 29.490000000000002,
          "carbs": 57.45,
          "fat": 11.72199999998,
          "p_pct": 0.26024912963488095,
          "c_pct": 0.5069960155145442,
          "f_pct": 0.23275485485057495,
          "goal_pct": 0.3213142857142857
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A002",
            "food": "Patata",
            "grams": 355,
            "note": "peso en crudo; cocinar al microondas",
            "state": "crudo"
          },
          {
            "food_id": "A016",
            "food": "Huevo entero",
            "grams": 60,
            "note": "1 huevo; a la plancha",
            "state": "crudo"
          },
          {
            "food_id": "A074",
            "food": "Jamón serrano",
            "grams": 60,
            "note": "quitar tocino/grasa blanca visible y pesar después",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A002",
            "food": "Patata",
            "grams": 322,
            "note": "peso en crudo; cocinar al microondas",
            "state": "crudo"
          },
          {
            "food_id": "A016",
            "food": "Huevo entero",
            "grams": 60,
            "note": "1 huevo; a la plancha",
            "state": "crudo"
          },
          {
            "food_id": "A074",
            "food": "Jamón serrano",
            "grams": 50,
            "note": "quitar tocino/grasa blanca visible y pesar después",
            "state": "producto"
          }
        ]
      },
      "hard_locked_food_ids": [
        "A016",
        "A074"
      ]
    },
    "R045": {
      "id": "R045",
      "code": "REC-045",
      "version": "1.2",
      "name": "Merluza con arroz al microondas, tomate con albahaca y verduras asadas",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "MERLUZA",
        "ARROZ",
        "COMIDA",
        "RAPIDA",
        "MICROONDAS",
        "COCINA_COMPARTIDA",
        "MERCADONA",
        "SIN_ACEITE",
        "VERDURAS_ASADAS",
        "TOMATE_ALBAHACA"
      ],
      "notes": "Receta para los dos con 1 tarro completo (400 g) de salsa de tomate datterino con albahaca Hacendado y 1 bolsa completa (450 g) de verduras asadas ultracongeladas Hacendado; no añadir aceite. Se conserva el arroz reducido que se utilizó al preparar esta versión. Cantidades base: Persona 1: 200 g de merluza (cruda), 75 g de arroz ultracongelado, 260 g de verduras y 230 g de tomate con albahaca. Persona 2: 150 g de merluza (cruda), 55 g de arroz, 190 g de verduras y 170 g de salsa de tomate. Preparación: 1) saltear las verduras asadas aún congeladas en sartén amplia, sin aceite añadido, 8-10 min destapadas hasta evaporar el exceso de agua; 2) añadir el bote entero de tomate con albahaca y calentar 2-3 min; 3) incorporar la merluza en trozos, tapar y cocinar 5-7 min hasta que esté hecha; 4) preparar el arroz al microondas según las instrucciones del envase; 5) añadirlo al conjunto y mezclar con cuidado 1 min más. El tarro completo de salsa (400 g) y la bolsa de verduras (450 g) quedan fijos; Nutriplan ajusta las fuentes de proteína e hidratos según los objetivos diarios. Esta variante es menos calórica que la anterior con fritada. Mezcla conjunta: reparto base aproximado 57,5 % / 42,5 %, recalculable por los objetivos.",
      "image": null,
      "image_status": "PENDIENTE",
      "mix_mode": "joint",
      "summary": {
        "P01": {
          "kcal": 454.3,
          "protein": 45.235,
          "carbs": 55.14,
          "fat": 3.635,
          "p_pct": 0.4167060096956577,
          "c_pct": 0.5079511302004768,
          "f_pct": 0.0753428601038656,
          "goal_pct": 0.23297435897435897
        },
        "P02": {
          "kcal": 336,
          "protein": 33.775,
          "carbs": 40.46,
          "fat": 2.705,
          "p_pct": 0.42049893396828364,
          "c_pct": 0.503727220380659,
          "f_pct": 0.07577384565105748,
          "goal_pct": 0.24
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A047",
            "food": "Lomos de merluza",
            "grams": 200,
            "note": "Pesar merluza en crudo; ajustable",
            "state": "crudo"
          },
          {
            "food_id": "A048",
            "food": "Arroz ultracongelado Hacendado",
            "grams": 75,
            "note": "Arroz ultracongelado Hacendado; peso de producto; ajustable",
            "state": "cocido"
          },
          {
            "food_id": "A019",
            "food": "Salteado de verduras asadas ultracongeladas",
            "grams": 260,
            "note": "Bolsa completa de 450 g para los dos; cantidad fija",
            "state": "producto"
          },
          {
            "food_id": "A054",
            "food": "Salsa de tomate datterino con albahaca",
            "grams": 230,
            "note": "Tarro completo de 400 g de tomate con albahaca para los dos; cantidad fija",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A047",
            "food": "Lomos de merluza",
            "grams": 150,
            "note": "Pesar merluza en crudo; ajustable",
            "state": "crudo"
          },
          {
            "food_id": "A048",
            "food": "Arroz ultracongelado Hacendado",
            "grams": 55,
            "note": "Arroz ultracongelado Hacendado; peso de producto; ajustable",
            "state": "cocido"
          },
          {
            "food_id": "A019",
            "food": "Salteado de verduras asadas ultracongeladas",
            "grams": 190,
            "note": "Bolsa completa de 450 g para los dos; cantidad fija",
            "state": "producto"
          },
          {
            "food_id": "A054",
            "food": "Salsa de tomate datterino con albahaca",
            "grams": 170,
            "note": "Tarro completo de 400 g de tomate con albahaca para los dos; cantidad fija",
            "state": "producto"
          }
        ]
      },
      "locked_food_ids": [
        "A054",
        "A019"
      ],
      "hard_locked_food_ids": [
        "A054",
        "A019"
      ],
      "calculation_mode": "INGREDIENT_SUM"
    },
    "R046": {
      "id": "R046",
      "code": "REC-046",
      "version": "1.3",
      "name": "Arroz meloso de pavo con sofrito triturado (Castey 28 cm)",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "ARROZ_MELOSO",
        "ARROZ",
        "PAVO",
        "COCINA_COMPARTIDA",
        "MERCADONA",
        "SOFRITO_TRITURADO"
      ],
      "notes": "Arroz meloso con sofrito triturado, preparación conjunta de dos adultos en Castey de 28 cm y placa Teka (1-9). BASE VALIDADA: 160 g de arroz redondo Hacendado seco, 300 g de solomillo de pavo crudo, 150 g de pimientos rojo/verde congelados, 80 g de cebolla, 160 g de tomate frito con aceite de oliva Mercadona, 500 ml de Paella Fácil de carne + 100 ml de caldo de pollo y 5 g de AOVE; ajo, pimentón dulce, azafrán y pimienta. Probar antes de salar.\nAJUSTE AUTOMÁTICO: consultar SIEMPRE la tabla «Ingredientes · mezcla completa» o «Total a cocinar», que muestra las cantidades efectivas para los dos. El arroz varía con el objetivo de hidratos y el pavo con el de proteínas. Pimientos, cebolla y tomate se ajustan proporcionalmente al TOTAL de arroz. Los caldos se adaptan a la misma Castey con una pauta ORIENTATIVA: 600 ml para 160 g de arroz, sumando o restando 3 ml por cada gramo de arroz de diferencia, y conservando proporción 5:1 (Paella Fácil:pollo). Fuera de 160 g este caldo es una estimación; controlar hervor, evaporación y punto del arroz. Aceite fijo 5 g.\nPREPARACIÓN: 1) Dorar el pavo en dados a potencia 7 con parte del aceite y reservar. 2) Sofreír los pimientos, cebolla y ajo hasta evaporar el agua; añadir pimentón y el tomate frito, reducir ligeramente y triturar. 3) Incorporar TODO el arroz indicado en la tabla y remover 1 min. 4) Calentar y añadir TODOS los caldos indicados en la tabla (en prueba base, 3 min al microondas), con azafrán. Inducción 6 hasta hervor visible; luego 4–5 para hervor suave y continuo. Mantener destapado al principio y remover cada 3–4 min del centro a los bordes. 5) Hacia el minuto 20 comprobar el grano y humedad; tapar parcialmente si sigue firme. Añadir el pavo reservado hacia el final, asegurando cocción completa (74 °C en el centro). 6) PRUEBA BASE: apagar a los 29 min de cocción, cuando faltaba un poco; apartar la Castey de la zona de inducción, reposar tapado 13 min y servir al minuto 42, en su punto. Ajustar tiempos al arroz y cantidad real, sin imponer siempre 29 min. Resultado buscado: jugoso/meloso, NO paella seca.\nPRUEBA ANTERIOR: 500 ml Paella Fácil + cantidad no medida de caldo de pollo, 35 min cocción y 20 min reposo también dieron buen resultado. Ración adicional de otra persona no incluida en los dos perfiles; recalcular manualmente si se necesita.",
      "image": null,
      "image_status": "PENDIENTE",
      "mix_mode": "joint",
      "summary": {
        "P01": {
          "kcal": 645.9,
          "protein": 48.985,
          "carbs": 88.17,
          "fat": 10.075,
          "p_pct": 0.3064938721560469,
          "c_pct": 0.5516701992038104,
          "f_pct": 0.14183592864014266,
          "goal_pct": 0.3312307692307692
        },
        "P02": {
          "kcal": 498.69999999999993,
          "protein": 37.665,
          "carbs": 68.62,
          "fat": 7.605,
          "p_pct": 0.3052361801918616,
          "c_pct": 0.5560946949360294,
          "f_pct": 0.13866912487210917,
          "goal_pct": 0.35621428571428565
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A064",
            "food": "Solomillo de pavo",
            "grams": 170,
            "note": "Pesar antes de cocinar; fuente principal de proteína",
            "state": "crudo"
          },
          {
            "food_id": "A075",
            "food": "Arroz redondo Hacendado (seco)",
            "grams": 90,
            "note": "Pesar en seco; fuente principal de hidratos",
            "state": "crudo"
          },
          {
            "food_id": "A076",
            "food": "Pimiento rojo y verde ultracongelado Hacendado",
            "grams": 85,
            "note": "Pesar congelado; mezcla de ambos pimientos",
            "state": "congelado"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 45,
            "note": "Para triturar en el sofrito",
            "state": "crudo"
          },
          {
            "food_id": "A066",
            "food": "Tomate frito con aceite de oliva",
            "grams": 90,
            "note": "Hacendado; triturar con las verduras",
            "state": "producto"
          },
          {
            "food_id": "A077",
            "food": "Caldo Paella Fácil de carne Gallina Blanca",
            "grams": 275,
            "note": "Paella Fácil de carne: 500 ml iniciales en total; 1 ml≈1 g.",
            "state": "producto"
          },
          {
            "food_id": "A058",
            "food": "Caldo de pollo Hacendado",
            "grams": 55,
            "note": "100 ml de caldo de pollo iniciales para el lote; ajustar nutrientes si se usa otra marca",
            "state": "producto"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 3,
            "note": "Para dorar y preparar el sofrito",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A064",
            "food": "Solomillo de pavo",
            "grams": 130,
            "note": "Pesar antes de cocinar; fuente principal de proteína",
            "state": "crudo"
          },
          {
            "food_id": "A075",
            "food": "Arroz redondo Hacendado (seco)",
            "grams": 70,
            "note": "Pesar en seco; fuente principal de hidratos",
            "state": "crudo"
          },
          {
            "food_id": "A076",
            "food": "Pimiento rojo y verde ultracongelado Hacendado",
            "grams": 65,
            "note": "Pesar congelado; mezcla de ambos pimientos",
            "state": "congelado"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 35,
            "note": "Para triturar en el sofrito",
            "state": "crudo"
          },
          {
            "food_id": "A066",
            "food": "Tomate frito con aceite de oliva",
            "grams": 70,
            "note": "Hacendado; triturar con las verduras",
            "state": "producto"
          },
          {
            "food_id": "A077",
            "food": "Caldo Paella Fácil de carne Gallina Blanca",
            "grams": 225,
            "note": "Paella Fácil de carne: 500 ml iniciales en total; 1 ml≈1 g.",
            "state": "producto"
          },
          {
            "food_id": "A058",
            "food": "Caldo de pollo Hacendado",
            "grams": 45,
            "note": "100 ml de caldo de pollo iniciales para el lote; ajustar nutrientes si se usa otra marca",
            "state": "producto"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 2,
            "note": "Para dorar y preparar el sofrito",
            "state": "producto"
          }
        ]
      },
      "locked_food_ids": [
        "A006"
      ],
      "hard_locked_food_ids": [
        "A006"
      ],
      "calculation_mode": "INGREDIENT_SUM",
      "batch_scaling": {
        "driver_food_id": "A075",
        "proportional_food_ids": [
          "A076",
          "A004",
          "A066"
        ],
        "broth_food_ids": [
          "A077",
          "A058"
        ],
        "broth_extra_ml_per_rice_g": 3
      }
    },
    "R047": {
      "id": "R047",
      "code": "REC-047",
      "version": "1.0",
      "name": "Tallarines con salmón, pimientos y tomate con albahaca",
      "type": "COMIDA",
      "status": "ACTIVA",
      "tags": [
        "SALMON",
        "PASTA",
        "TALLARINES",
        "PIMIENTOS",
        "TOMATE_ALBAHACA",
        "COMIDA",
        "COCINA_COMPARTIDA",
        "MERCADONA",
        "SIN_ACEITE"
      ],
      "notes": "Receta de mezcla conjunta para dos. INGREDIENTES TOTALES: 260 g de salmón en lomos (en crudo), 140 g de tallarines Hacendado (en seco), 150 g de pimiento rojo y verde ultracongelado Hacendado (pesado congelado), 80 g de cebolla y 200 g de salsa de tomate datterino con albahaca Hacendado. No añadir aceite: el salmón aporta grasa suficiente. Reparto inicial aproximado 57 % Persona 1 y 43 % Persona 2. El sofrito (pimiento, cebolla y tomate) mantiene cantidades fijas de lote; Nutriplan ajusta automáticamente el salmón y los tallarines según los objetivos del día.\nPREPARACIÓN: 1) Cocer los tallarines en agua hirviendo con un poco de sal según el tiempo del envase; reservar una pequeña taza del agua de cocción y escurrir. 2) En una sartén antiadherente amplia, cocinar 150 g de pimientos congelados a fuego medio-alto durante 6-8 min, destapados, hasta evaporar el agua. Añadir 80 g de cebolla picada y pochar otros 5-7 min, añadiendo un chorrito de agua si se pega. 3) Añadir los 200 g de tomate con albahaca, pimienta negra y ajo en polvo al gusto. Cocinar 2-3 min. Se puede triturar el sofrito si se prefiere una salsa homogénea. 4) Incorporar el salmón en dados medianos y cocinar 4-6 min a fuego medio, moviendo suavemente, hasta que quede hecho; evitar sobrecocer. 5) Mezclar los tallarines con la salsa y el salmón durante 1-2 min; añadir solo un poco del agua de cocción reservada si queda demasiado espeso. Rectificar de sal si hace falta. Pesar la preparación final si se desea repartir con precisión tras la mezcla. Sin AOVE añadido.\nNOTA NUTRICIONAL: los valores del salmón se basan en lomos congelados Hacendado (223 kcal / 100 g); si se utiliza salmón fresco u otro tipo, comprobar la etiqueta.",
      "image": null,
      "image_status": "PENDIENTE",
      "mix_mode": "joint",
      "summary": {
        "P01": {
          "kcal": 704.1999999999999,
          "protein": 42.925,
          "carbs": 72.28,
          "fat": 26.16,
          "p_pct": 0.24660328038376467,
          "c_pct": 0.41524717777841613,
          "f_pct": 0.3381495418378192,
          "goal_pct": 0.3611282051282051
        },
        "P02": {
          "kcal": 523,
          "protein": 31.705000000000002,
          "carbs": 54.309999999999995,
          "fat": 19.220000000000002,
          "p_pct": 0.2452808293362216,
          "c_pct": 0.4201609159832895,
          "f_pct": 0.334558254680489,
          "goal_pct": 0.37357142857142855
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A017",
            "food": "Salmón en lomos",
            "grams": 150,
            "note": "Peso del salmón en crudo, sin piel/espinas; fuente principal de proteína y grasa ajustable",
            "state": "crudo"
          },
          {
            "food_id": "A031",
            "food": "Tallarines secos",
            "grams": 80,
            "note": "Pesar los tallarines en seco; fuente principal de hidratos ajustable",
            "state": "seco"
          },
          {
            "food_id": "A076",
            "food": "Pimiento rojo y verde ultracongelado Hacendado",
            "grams": 85,
            "note": "Pesar aún congelado; cantidad fija del sofrito para ambos",
            "state": "congelado"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 45,
            "note": "Peso en crudo; pochar con los pimientos; cantidad fija",
            "state": "crudo"
          },
          {
            "food_id": "A054",
            "food": "Salsa de tomate datterino con albahaca",
            "grams": 115,
            "note": "Tomate datterino con albahaca Hacendado; cantidad fija",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A017",
            "food": "Salmón en lomos",
            "grams": 110,
            "note": "Peso del salmón en crudo, sin piel/espinas; fuente principal de proteína y grasa ajustable",
            "state": "crudo"
          },
          {
            "food_id": "A031",
            "food": "Tallarines secos",
            "grams": 60,
            "note": "Pesar los tallarines en seco; fuente principal de hidratos ajustable",
            "state": "seco"
          },
          {
            "food_id": "A076",
            "food": "Pimiento rojo y verde ultracongelado Hacendado",
            "grams": 65,
            "note": "Pesar aún congelado; cantidad fija del sofrito para ambos",
            "state": "congelado"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 35,
            "note": "Peso en crudo; pochar con los pimientos; cantidad fija",
            "state": "crudo"
          },
          {
            "food_id": "A054",
            "food": "Salsa de tomate datterino con albahaca",
            "grams": 85,
            "note": "Tomate datterino con albahaca Hacendado; cantidad fija",
            "state": "producto"
          }
        ]
      },
      "locked_food_ids": [
        "A076",
        "A004",
        "A054"
      ],
      "hard_locked_food_ids": [
        "A076",
        "A004",
        "A054"
      ],
      "calculation_mode": "INGREDIENT_SUM"
    },
    "R048": {
      "id": "R048",
      "code": "REC-048",
      "version": "1.3",
      "name": "Tallarines con solomillo de pavo, pimientos y tomate frito",
      "type": "COMIDA",
      "types": [
        "COMIDA"
      ],
      "status": "ACTIVA",
      "tags": [
        "PAVO",
        "PASTA",
        "TALLARINES",
        "PIMIENTOS",
        "TOMATE_FRITO",
        "COMIDA",
        "COCINA_COMPARTIDA",
        "MERCADONA",
        "SIN_ACEITE_ADICIONAL"
      ],
      "notes": "Receta conjunta para dos. INGREDIENTES BASE DEL LOTE (ANTES DE AJUSTES): 320 g de solomillo de pavo crudo, 140 g de tallarines secos Hacendado, 150 g de pimiento rojo y verde ultracongelado Hacendado, 80 g de cebolla y 210 g de tomate frito con aceite de oliva Mercadona. Son cantidades de referencia, NO obligatorias: Nutriplan ajusta los tallarines a los objetivos de hidratos y el solomillo de pavo a los de proteínas. El pimiento, la cebolla y el tomate siguen automáticamente la proporción del TOTAL de tallarines de los dos (base: por cada 140 g de pasta, 150 g pimientos, 80 g cebolla, 210 g tomate). TODOS los ingredientes son variables por defecto. En la tabla de ingredientes de la app puedes activar la casilla «Fijo» de cualquiera de ellos para conservar sus gramos base, o desactivarla para volver al ajuste automático. El bloqueo es global para esta receta y se aplica al lote conjunto, no solo a una persona. No hace falta usar el brick de 210 g entero: ajustar la cantidad según indique Nutriplan. No añadir aceite adicional; el tomate frito ya contiene aceite. Las kcal y macros se recalculan desde los gramos efectivos.\nPREPARACIÓN: 1) Consultar la tabla «Ingredientes · mezcla completa» para ver las cantidades reales del día y pesar los tallarines en seco. Cocerlos siguiendo el envase; reservar un poco de agua de cocción. 2) Cocinar los pimientos congelados en sartén antiadherente destapada a fuego medio-alto durante 6–8 min hasta evaporar el agua. 3) Añadir la cebolla picada y pochar 5–7 min, con un poco de agua si se pega. 4) Incorporar el tomate frito, reducir 2–3 min y triturar el sofrito si se prefiere una salsa fina. 5) Cortar el pavo y cocinarlo por completo en la salsa hasta alcanzar 74 °C en el centro (el tiempo depende del grosor). 6) Mezclar con los tallarines 1–2 min y usar el agua reservada para ajustar la textura. Pimienta, ajo en polvo y sal al gusto. Si se mezcla todo, repartir la preparación final según los porcentajes indicados por Nutriplan.\nREPARTO BASE: Persona 1: 180 g de pavo y 80 g de tallarines. Persona 2: 140 g de pavo y 60 g de tallarines. Ingredientes del sofrito de referencia: pimientos 85/65 g, cebolla 45/35 g y tomate 120/90 g. Los valores pueden variar con los objetivos de cada día.",
      "image": null,
      "image_status": "PENDIENTE",
      "mix_mode": "joint",
      "summary": {
        "P01": {
          "kcal": 588.6,
          "protein": 53.06,
          "carbs": 78.45,
          "fat": 5.785,
          "p_pct": 0.3671305385699829,
          "c_pct": 0.5428079674107645,
          "f_pct": 0.09006149401925255,
          "goal_pct": 0.3018461538461539
        },
        "P02": {
          "kcal": 446.9,
          "protein": 40.92,
          "carbs": 59.05,
          "fat": 4.345,
          "p_pct": 0.37286012050525646,
          "c_pct": 0.5380593869949998,
          "f_pct": 0.08908049249974372,
          "goal_pct": 0.3192142857142857
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A064",
            "food": "Solomillo de pavo",
            "grams": 180,
            "note": "Pesar en crudo; ajustable por objetivos de proteína. Marca «Fijo» para mantener su cantidad base.",
            "state": "crudo"
          },
          {
            "food_id": "A031",
            "food": "Tallarines secos",
            "grams": 80,
            "note": "Pesar en seco; ajustable por objetivos de hidratos. Marca «Fijo» para mantener la pasta base.",
            "state": "seco"
          },
          {
            "food_id": "A076",
            "food": "Pimiento rojo y verde ultracongelado Hacendado",
            "grams": 85,
            "note": "Pesar congelado; ajustable proporcionalmente a la pasta total. Puede fijarse manualmente.",
            "state": "congelado"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 45,
            "note": "Pesar en crudo; ajustable proporcionalmente a la pasta total. Puede fijarse manualmente.",
            "state": "crudo"
          },
          {
            "food_id": "A066",
            "food": "Tomate frito con aceite de oliva",
            "grams": 120,
            "note": "Tomate frito con aceite de oliva Mercadona; ajustable a la pasta total. No es obligatorio usar el brick completo; puede fijarse manualmente.",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A064",
            "food": "Solomillo de pavo",
            "grams": 140,
            "note": "Pesar en crudo; ajustable por objetivos de proteína. Marca «Fijo» para mantener su cantidad base.",
            "state": "crudo"
          },
          {
            "food_id": "A031",
            "food": "Tallarines secos",
            "grams": 60,
            "note": "Pesar en seco; ajustable por objetivos de hidratos. Marca «Fijo» para mantener la pasta base.",
            "state": "seco"
          },
          {
            "food_id": "A076",
            "food": "Pimiento rojo y verde ultracongelado Hacendado",
            "grams": 65,
            "note": "Pesar congelado; ajustable proporcionalmente a la pasta total. Puede fijarse manualmente.",
            "state": "congelado"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 35,
            "note": "Pesar en crudo; ajustable proporcionalmente a la pasta total. Puede fijarse manualmente.",
            "state": "crudo"
          },
          {
            "food_id": "A066",
            "food": "Tomate frito con aceite de oliva",
            "grams": 90,
            "note": "Tomate frito con aceite de oliva Mercadona; ajustable a la pasta total. No es obligatorio usar el brick completo; puede fijarse manualmente.",
            "state": "producto"
          }
        ]
      },
      "locked_food_ids": [],
      "hard_locked_food_ids": [],
      "calculation_mode": "INGREDIENT_SUM",
      "batch_scaling": {
        "driver_food_id": "A031",
        "proportional_food_ids": [
          "A076",
          "A004",
          "A066"
        ]
      }
    },
    "R048C": {
      "id": "R048C",
      "code": "REC-048-CENA",
      "version": "1.0",
      "name": "Tallarines con solomillo de pavo, pimientos y tomate frito (cena individual)",
      "type": "CENA",
      "types": [
        "CENA"
      ],
      "status": "ACTIVA",
      "tags": [
        "PAVO",
        "PASTA",
        "TALLARINES",
        "PIMIENTOS",
        "TOMATE_FRITO",
        "CENA",
        "MERCADONA",
        "SIN_ACEITE_ADICIONAL",
        "RACIONES_INDIVIDUALES"
      ],
      "notes": "VARIANTE DE CENA INDIVIDUAL DE REC-048. Se calculan y pesan por separado los ingredientes de Persona 1 y Persona 2; NO se utiliza mezcla conjunta ni reparto porcentual. Los tallarines (pesar en seco), el solomillo de pavo (pesar en crudo), los pimientos congelados, la cebolla y el tomate frito son variables por defecto, con ajuste automático individual según los objetivos y la distribución del día. Cada ingrediente puede marcarse como «Fijo» de forma independiente. No añadir aceite adicional, ya que el tomate frito ya lleva aceite. PREPARACIÓN: 1) Consultar los gramos individuales calculados para cada persona y pesar por separado los ingredientes. 2) Cocer los tallarines en agua y reservar algo de su cocción. 3) Saltear los pimientos hasta evaporar el agua, añadir cebolla y pochar. 4) Incorporar el tomate frito, reducir y, si se desea, triturar. 5) Cocinar completamente el solomillo de pavo en la salsa hasta 74 °C en el centro. 6) Montar cada plato con los gramos individuales de pasta, pavo y salsa; se pueden cocinar varios ingredientes a la vez siempre que se conserven las cantidades asignadas a cada persona y NO se reparta la mezcla final por un porcentaje. REFERENCIAS BASE (antes de ajustar): Persona 1: 180 g pavo, 80 g tallarines, 85 g pimientos, 45 g cebolla, 120 g tomate frito. Persona 2: 140 g pavo, 60 g tallarines, 65 g pimientos, 35 g cebolla, 90 g tomate frito. Las cantidades finales las determina Nutriplan por persona.",
      "image": null,
      "image_status": "PENDIENTE",
      "mix_mode": "individual",
      "summary": {
        "P01": {
          "kcal": 588.6,
          "protein": 53.06,
          "carbs": 78.45,
          "fat": 5.785,
          "p_pct": 0.3671305385699829,
          "c_pct": 0.5428079674107645,
          "f_pct": 0.09006149401925255,
          "goal_pct": 0.3018461538461539
        },
        "P02": {
          "kcal": 446.9,
          "protein": 40.92,
          "carbs": 59.05,
          "fat": 4.345,
          "p_pct": 0.37286012050525646,
          "c_pct": 0.5380593869949998,
          "f_pct": 0.08908049249974372,
          "goal_pct": 0.3192142857142857
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A064",
            "food": "Solomillo de pavo",
            "grams": 180,
            "note": "Pesar en crudo; ajustable por objetivos de proteína. Marca «Fijo» para mantener su cantidad base.",
            "state": "crudo"
          },
          {
            "food_id": "A031",
            "food": "Tallarines secos",
            "grams": 80,
            "note": "Pesar en seco; ajustable por objetivos de hidratos. Marca «Fijo» para mantener la pasta base.",
            "state": "seco"
          },
          {
            "food_id": "A076",
            "food": "Pimiento rojo y verde ultracongelado Hacendado",
            "grams": 85,
            "note": "Pesar congelado; ajustable proporcionalmente a la pasta total. Puede fijarse manualmente.",
            "state": "congelado"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 45,
            "note": "Pesar en crudo; ajustable proporcionalmente a la pasta total. Puede fijarse manualmente.",
            "state": "crudo"
          },
          {
            "food_id": "A066",
            "food": "Tomate frito con aceite de oliva",
            "grams": 120,
            "note": "Tomate frito con aceite de oliva Mercadona; ajustable a la pasta total. No es obligatorio usar el brick completo; puede fijarse manualmente.",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A064",
            "food": "Solomillo de pavo",
            "grams": 140,
            "note": "Pesar en crudo; ajustable por objetivos de proteína. Marca «Fijo» para mantener su cantidad base.",
            "state": "crudo"
          },
          {
            "food_id": "A031",
            "food": "Tallarines secos",
            "grams": 60,
            "note": "Pesar en seco; ajustable por objetivos de hidratos. Marca «Fijo» para mantener la pasta base.",
            "state": "seco"
          },
          {
            "food_id": "A076",
            "food": "Pimiento rojo y verde ultracongelado Hacendado",
            "grams": 65,
            "note": "Pesar congelado; ajustable proporcionalmente a la pasta total. Puede fijarse manualmente.",
            "state": "congelado"
          },
          {
            "food_id": "A004",
            "food": "Cebolla",
            "grams": 35,
            "note": "Pesar en crudo; ajustable proporcionalmente a la pasta total. Puede fijarse manualmente.",
            "state": "crudo"
          },
          {
            "food_id": "A066",
            "food": "Tomate frito con aceite de oliva",
            "grams": 90,
            "note": "Tomate frito con aceite de oliva Mercadona; ajustable a la pasta total. No es obligatorio usar el brick completo; puede fijarse manualmente.",
            "state": "producto"
          }
        ]
      },
      "locked_food_ids": [],
      "hard_locked_food_ids": [],
      "calculation_mode": "INGREDIENT_SUM"
    },
    "R049": {
      "id": "R049",
      "code": "REC-049",
      "version": "1.3",
      "name": "Carrilladas al vino con patatas al microondas",
      "type": "COMIDA",
      "types": [
        "COMIDA",
        "CENA"
      ],
      "status": "ACTIVA",
      "tags": [
        "CARRILLADAS",
        "CERDO",
        "PATATA",
        "MICROONDAS",
        "MERCADONA",
        "COMIDA",
        "CENA",
        "PRECOCINADO",
        "COCINA_COMPARTIDA",
        "REPARTO_PORCENTUAL"
      ],
      "notes": "RECETA CONJUNTA PARA DOS PERSONAS Y REPARTO PORCENTUAL. Preparar una sola cantidad total de carrilladas al vino Hacendado con salsa y patatas al microondas, y repartir el mismo porcentaje de cada componente ya cocinado entre las dos personas. Elegir en el menú diario el envase entero (700 g) o medio envase (350 g), incluida la salsa. La cantidad elegida es fija para el lote de dos personas. Nutriplan ajusta las patatas según hidratos y el aceite según grasas. Los porcentajes de Jorge y Eva que muestra la app se aplican por separado al peso final de las carrilladas CON salsa y al peso final de las patatas, para que la composición sea proporcional sin tener que mezclar ambos alimentos. INGREDIENTES BASE DE TODO EL LOTE (antes de ajustes): 700 g de carrilladas con salsa, 520 g de patata pesada pelada en crudo y 4 g de aceite de oliva. Las cantidades reales del día son las de «Ingredientes · receta conjunta», no las cifras base. PREPARACIÓN: 1) Pelar y pesar en crudo toda la patata indicada para los dos; cortarla en rodajas o dados parecidos. 2) Añadir el aceite indicado, mezclar en recipiente apto para microondas con tapa ventilada y cocinar aproximadamente 7–12 minutos a potencia alta, removiendo a mitad, hasta que esté tierna (ajustar al peso y la potencia). 3) Calentar la cantidad seleccionada de carrilladas con su parte proporcional de salsa. Si se usa medio envase, guardar el resto refrigerado y consumir dentro de 48 horas tras abrirlo. Según el envase, en cazuela a fuego bajo durante unos 15 min removiendo; alternativamente horno a 180 ºC durante 25 min o air fryer a 180 ºC durante 20 min. 4) Pesar las carrilladas ya calientes con su salsa, y por separado las patatas ya cocinadas. 5) Repartir de CADA componente el porcentaje para Jorge y Eva mostrado por Nutriplan. Ejemplo: si el reparto es 56 % / 44 %, servir el 56 % de las carrilladas con salsa y el 56 % de las patatas a Jorge, y el resto a Eva. No es necesario mezclarlo todo en una sola fuente. Las carrilladas permanecen fijas; las patatas y el aceite son variables y pueden fijarse manualmente. No añadir sal de entrada: el preparado tiene 1,3 g de sal por 100 g. Conservar refrigerado y consumir dentro de 48 horas tras abrir el envase según la etiqueta. Contiene sulfitos.",
      "image": null,
      "image_status": "PENDIENTE",
      "summary": {
        "P01": {
          "kcal": 731.1600000000001,
          "protein": 60.88,
          "carbs": 58.056,
          "fat": 29.740000000000002,
          "p_pct": 0.3275742395790176,
          "c_pct": 0.31237927156700795,
          "f_pct": 0.36004648885397444,
          "goal_pct": 0.3749538461538462
        },
        "P02": {
          "kcal": 566.24,
          "protein": 47.519999999999996,
          "carbs": 42.943999999999996,
          "fat": 23.779999999999998,
          "p_pct": 0.3300710569636519,
          "c_pct": 0.29828643666344834,
          "f_pct": 0.3716425063728997,
          "goal_pct": 0.40445714285714285
        }
      },
      "portions": {
        "P01": [
          {
            "food_id": "A078",
            "food": "Carrilladas de cerdo al vino Hacendado (con salsa)",
            "grams": 392,
            "note": "Cantidad fija según selector: 700 g o 350 g para los dos, incluida la salsa.",
            "state": "producto"
          },
          {
            "food_id": "A079",
            "food": "Patata fresca para microondas (peso en crudo)",
            "grams": 300,
            "note": "Pesar pelada y cruda; cocer tapada en recipiente apto para microondas.",
            "state": "crudo"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 2,
            "note": "Medir el aceite añadido a las patatas; también es variable.",
            "state": "producto"
          }
        ],
        "P02": [
          {
            "food_id": "A078",
            "food": "Carrilladas de cerdo al vino Hacendado (con salsa)",
            "grams": 308,
            "note": "Cantidad fija según selector: 700 g o 350 g para los dos, incluida la salsa.",
            "state": "producto"
          },
          {
            "food_id": "A079",
            "food": "Patata fresca para microondas (peso en crudo)",
            "grams": 220,
            "note": "Pesar pelada y cruda; cocer tapada en recipiente apto para microondas.",
            "state": "crudo"
          },
          {
            "food_id": "A006",
            "food": "Aceite de oliva virgen extra",
            "grams": 2,
            "note": "Medir el aceite añadido a las patatas; también es variable.",
            "state": "producto"
          }
        ]
      },
      "locked_food_ids": [
        "A078"
      ],
      "hard_locked_food_ids": [
        "A078"
      ],
      "calculation_mode": "INGREDIENT_SUM",
      "mix_mode": "joint",
      "joint_serving_mode": "components"
    }
  },
  "foods": {
    "A001": {
      "name": "Pechuga de pollo cruda",
      "source": "Tabla propia",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Pesar antes de cocinar. Referencia usada en Nutriplan: 106 kcal · 24 g proteína · 0 g HC · 1,1 g grasa por 100 g.",
      "state": "crudo",
      "nutrition_100": {
        "kcal": 106,
        "protein": 24,
        "carbs": 0,
        "fat": 1.1
      }
    },
    "A002": {
      "name": "Patata",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": null,
      "state": "crudo"
    },
    "A003": {
      "name": "Champiñones laminados",
      "source": "Mercadona",
      "pack_g": 450,
      "pack_unit": "bote",
      "pack_notes": "Peso neto 450 g; peso escurrido 250 g",
      "state": "peso escurrido"
    },
    "A004": {
      "name": "Cebolla",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": null,
      "state": "crudo",
      "nutrition_100": {
        "kcal": 40,
        "protein": 1.1,
        "carbs": 9.3,
        "fat": 0.1
      }
    },
    "A005": {
      "name": "Leche evaporada parcialmente desnatada",
      "source": "Mercadona",
      "pack_g": 200,
      "pack_unit": "brick",
      "pack_notes": "Envase mostrado de 200 ml aprox.",
      "state": "producto"
    },
    "A006": {
      "name": "Aceite de oliva virgen extra",
      "source": "Mercadona/Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": null,
      "state": "producto",
      "nutrition_100": {
        "kcal": 900,
        "protein": 0,
        "carbs": 0,
        "fat": 100
      }
    },
    "A007": {
      "name": "Yogur griego natural",
      "source": "Mercadona",
      "pack_g": 125,
      "pack_unit": "vasito",
      "pack_notes": "Vasito individual de 125 g",
      "state": "producto",
      "nutrition_100": {
        "kcal": 60,
        "protein": 5.8,
        "carbs": 4.7,
        "fat": 2
      }
    },
    "A008": {
      "name": "Plátano",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Valores estándar de fruta fresca; peso comestible sin piel.",
      "state": "parte comestible",
      "nutrition_100": {
        "kcal": 89,
        "protein": 1.1,
        "carbs": 22.8,
        "fat": 0.3
      }
    },
    "A009": {
      "name": "Impact Whey Protein MyProtein sin sabor",
      "source": "MyProtein",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": null,
      "state": "polvo"
    },
    "A010": {
      "name": "Gotas de chocolate para fundir Hacendado",
      "source": "Mercadona",
      "pack_g": null,
      "pack_unit": "bolsa",
      "pack_notes": "501 kcal · 6,0 g proteína · 59 g HC · 25 g grasa por 100 g. Etiqueta aportada.",
      "state": "producto"
    },
    "A011": {
      "name": "Pan de molde Hacendado",
      "source": "Mercadona",
      "pack_g": 450,
      "pack_unit": "paquete",
      "pack_notes": "Etiqueta aportada: 237 kcal, 8,2 g proteína, 42 g HC, 3,1 g grasa por 100 g. Cada rebanada = 28 g.",
      "state": "producto"
    },
    "A012": {
      "name": "Pechuga de pavo en lonchas",
      "source": "Mercadona",
      "pack_g": 200,
      "pack_unit": "paquete",
      "pack_notes": "Paquete 200 g. Aproximadamente 25 g por loncha (6 lonchas ≈150 g).",
      "state": "producto",
      "nutrition_100": {
        "kcal": 89,
        "protein": 19.5,
        "carbs": 1,
        "fat": 1.3
      }
    },
    "A013": {
      "name": "Queso Havarti light",
      "source": "Mercadona",
      "pack_g": 300,
      "pack_unit": "paquete",
      "pack_notes": "1 loncha ≈25 g",
      "state": "producto",
      "nutrition_100": {
        "kcal": 267,
        "protein": 27,
        "carbs": 1.6,
        "fat": 17
      }
    },
    "A014": {
      "name": "Cebolla caramelizada con aceite de oliva",
      "source": "Mercadona",
      "pack_g": 190,
      "pack_unit": "bote",
      "pack_notes": "Peso neto 190 g",
      "state": "producto"
    },
    "A015": {
      "name": "Mostaza",
      "source": "Mercadona",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": null,
      "state": "producto"
    },
    "A016": {
      "name": "Huevo entero",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": null,
      "state": "crudo",
      "nutrition_100": {
        "kcal": 130,
        "protein": 10.5,
        "carbs": 1,
        "fat": 8.8333333333
      }
    },
    "A017": {
      "name": "Salmón en lomos",
      "source": "Mercadona",
      "pack_g": null,
      "pack_unit": "bandeja",
      "pack_notes": "Valor de referencia de lomos de salmón congelados Hacendado: 223 kcal, 20 g proteína, 0 g HC y 16 g grasas / 100 g. Pesar en crudo; revisar la etiqueta si se usa salmón fresco u otro formato.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 223,
        "protein": 20,
        "carbs": 0,
        "fat": 16
      }
    },
    "A018": {
      "name": "Arroz ultracongelado",
      "source": "Mercadona",
      "pack_g": 1000,
      "pack_unit": "bolsa",
      "pack_notes": "Bolsa 1 kg (6 x 167 g aprox.)",
      "state": "producto"
    },
    "A019": {
      "name": "Salteado de verduras asadas ultracongeladas",
      "source": "Mercadona",
      "pack_g": 450,
      "pack_unit": "bolsa",
      "pack_notes": "Bolsa 450 g. Etiqueta aportada: 46 kcal · 1,8 g proteína · 8 g HC · 0,1 g grasa por 100 g.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 46,
        "protein": 1.8,
        "carbs": 8,
        "fat": 0.1
      }
    },
    "A020": {
      "name": "Fritada pisto Hacendado",
      "source": "Mercadona",
      "pack_g": 380,
      "pack_unit": "brick",
      "pack_notes": "Brick 380 g. Etiqueta aportada: 92 kcal · 1,3 g proteína · 10,4 g HC · 4,7 g grasa por 100 g.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 92,
        "protein": 1.3,
        "carbs": 10.4,
        "fat": 4.7
      }
    },
    "A021": {
      "name": "Tortillas de avena 51% Hacendado",
      "source": "Mercadona",
      "pack_g": 360,
      "pack_unit": "paquete",
      "pack_notes": "Paquete 6 ud. (360 g); 60 g por tortilla",
      "state": "producto",
      "nutrition_100": {
        "kcal": 287,
        "protein": 15,
        "carbs": 40,
        "fat": 6
      }
    },
    "A022": {
      "name": "Harina de avena Hacendado",
      "source": "Mercadona",
      "pack_g": null,
      "pack_unit": "paquete",
      "pack_notes": "Completar peso del envase cuando se confirme",
      "state": "producto"
    },
    "A023": {
      "name": "Evolate 2.0 Chocolate",
      "source": "HSN",
      "pack_g": null,
      "pack_unit": "bolsa",
      "pack_notes": "30 g = 1 scoop en la receta original",
      "state": "polvo"
    },
    "A024": {
      "name": "Leche desnatada Covap",
      "source": "Covap",
      "pack_g": null,
      "pack_unit": "brick",
      "pack_notes": "Medida en ml",
      "state": "producto"
    },
    "A025": {
      "name": "Hielo",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "0 kcal",
      "state": "producto"
    },
    "A026": {
      "name": "Cacao desgrasado en polvo",
      "source": "Mercadona",
      "pack_g": 265,
      "pack_unit": "paquete",
      "pack_notes": "375 kcal · 25,5 g proteína · 16,3 g HC · 16 g grasa · 31,7 g fibra por 100 g",
      "state": "producto"
    },
    "A027": {
      "name": "Pan baguette",
      "source": "Panadería / valor de la pauta",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "75 g = 205 kcal según la captura de la pauta",
      "state": "producto"
    },
    "A028": {
      "name": "Pechuga de pavo 92%",
      "source": "Mercadona",
      "pack_g": null,
      "pack_unit": "paquete",
      "pack_notes": "75 g = 67 kcal según la captura de la pauta",
      "state": "producto",
      "nutrition_100": {
        "kcal": 89,
        "protein": 19.5,
        "carbs": 1,
        "fat": 1.3
      }
    },
    "A029": {
      "name": "Tomate rallado",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Tomate natural rallado; 100 g ≈ 18 kcal",
      "state": "crudo",
      "nutrition_100": {
        "kcal": 18,
        "protein": 0.9,
        "carbs": 3.9,
        "fat": 0.2
      }
    },
    "A030": {
      "name": "Lechuga",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Valores orientativos de lechuga fresca",
      "state": "crudo",
      "nutrition_100": {
        "kcal": 15,
        "protein": 1.4,
        "carbs": 2.9,
        "fat": 0.2
      }
    },
    "A031": {
      "name": "Tallarines secos",
      "source": "Mercadona",
      "pack_g": 500,
      "pack_unit": "paquete",
      "pack_notes": "361 kcal · 13 g proteína · 72 g HC · 1,5 g grasa por 100 g. Valores de la etiqueta aportada.",
      "state": "seco",
      "nutrition_100": {
        "kcal": 361,
        "protein": 13,
        "carbs": 72,
        "fat": 1.5
      }
    },
    "A032": {
      "name": "Pimienta negra",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Cantidad culinaria; aporte energético despreciable.",
      "state": "producto"
    },
    "A033": {
      "name": "Ajo en polvo",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Cantidad culinaria pequeña.",
      "state": "producto"
    },
    "A034": {
      "name": "Nuez moscada",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Opcional; cantidad culinaria pequeña.",
      "state": "producto"
    },
    "A036": {
      "name": "Semillas de chía Hacendado",
      "source": "Mercadona",
      "pack_g": null,
      "pack_unit": "paquete",
      "pack_notes": "Ingrediente del overnight oats.",
      "state": "seco"
    },
    "A037": {
      "name": "Cacahuete desgrasado en polvo",
      "source": "Mercadona / genérico",
      "pack_g": null,
      "pack_unit": "paquete",
      "pack_notes": "Ingrediente del overnight oats.",
      "state": "polvo"
    },
    "A039": {
      "name": "Café",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Café solo; aporte energético despreciable. La leche se contabiliza aparte.",
      "state": "bebida"
    },
    "A035": {
      "name": "Pimiento",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Verdura habitual para salteados.",
      "state": "crudo"
    },
    "A038": {
      "name": "Calabacín",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Verdura habitual para salteados.",
      "state": "crudo"
    },
    "A040": {
      "name": "Tomate frito Hacendado",
      "source": "Mercadona",
      "pack_g": 400,
      "pack_unit": "tarro",
      "pack_notes": "81 kcal · 1,4 g proteína · 11,6 g HC · 3,0 g grasa por 100 g. Etiqueta aportada por el usuario.",
      "state": "producto"
    },
    "A041": {
      "name": "Atún al natural Hacendado",
      "source": "Mercadona / referencia",
      "pack_g": null,
      "pack_unit": "lata",
      "pack_notes": "Referencia provisional: 98 kcal · 21 g proteína · 0,9 g HC · 1,2 g grasa por 100 g escurrido. Sustituir por etiqueta concreta si se aporta.",
      "state": "peso escurrido"
    },
    "A042": {
      "name": "Mermelada de melocotón Hacendado",
      "source": "Mercadona",
      "pack_g": 440,
      "pack_unit": "tarro",
      "pack_notes": "Etiqueta aportada: 194 kcal, 0,5 g proteína, 48 g HC, 0 g grasa por 100 g.",
      "state": "producto"
    },
    "A043": {
      "name": "Melocotón",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": "pieza",
      "pack_notes": "Valores estándar de fruta fresca; peso comestible.",
      "state": "crudo",
      "nutrition_100": {
        "kcal": 39,
        "protein": 0.9,
        "carbs": 9.5,
        "fat": 0.3
      }
    },
    "A044": {
      "name": "Sandía",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Valores estándar de fruta fresca; peso de la pulpa.",
      "state": "crudo",
      "nutrition_100": {
        "kcal": 30,
        "protein": 0.6,
        "carbs": 7.6,
        "fat": 0.2
      }
    },
    "A045": {
      "name": "Gelatina neutra en hojas",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": "hoja",
      "pack_notes": "REC-022 usa 2 hojas. Aporte energético despreciable a efectos prácticos.",
      "state": "producto"
    },
    "A046": {
      "name": "Copos de cereales sin azúcares añadidos Mercadona",
      "source": "Mercadona",
      "pack_g": null,
      "pack_unit": "paquete",
      "pack_notes": "20 g por ración en REC-022. Mantener cantidad fija.",
      "state": "producto"
    },
    "A047": {
      "name": "Lomos de merluza",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Referencia Nutriplan: 18 g proteína y 1 g grasa por 100 g.",
      "state": "crudo",
      "nutrition_100": {
        "kcal": 81,
        "protein": 18,
        "carbs": 0,
        "fat": 1
      }
    },
    "A048": {
      "name": "Arroz ultracongelado Hacendado",
      "source": "Mercadona",
      "pack_g": 167,
      "pack_unit": "bolsita",
      "pack_notes": "Paquete 1 kg: 6 bolsitas de aprox. 167 g. Etiqueta aportada: 126 kcal · 2,7 g proteína · 28 g HC · 0,3 g grasa por 100 g.",
      "state": "cocido",
      "nutrition_100": {
        "kcal": 126,
        "protein": 2.7,
        "carbs": 28,
        "fat": 0.3
      }
    },
    "A049": {
      "name": "Salsa de soja Hacendado",
      "source": "Mercadona",
      "pack_g": 250,
      "pack_unit": "ml",
      "pack_notes": "Etiqueta aportada: 66 kcal · 7,3 g proteína · 6,3 g HC · <0,5 g grasa · 12,5 g sal por 100 ml.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 66,
        "protein": 7.3,
        "carbs": 6.3,
        "fat": 0.5
      }
    },
    "A050": {
      "name": "Queso fresco batido 0% Hacendado",
      "source": "Mercadona",
      "pack_g": 500,
      "pack_unit": "tarrina",
      "pack_notes": "46 kcal · 8,0 g proteína · 3,5 g HC · <0,5 g grasa por 100 g. Etiqueta aportada.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 46,
        "protein": 8,
        "carbs": 3.5,
        "fat": 0.3
      }
    },
    "A051": {
      "name": "Pasta de hélices seca",
      "source": "Genérico / Mercadona",
      "pack_g": null,
      "pack_unit": "paquete",
      "pack_notes": "Pesar en seco. Valores de referencia: 361 kcal · 13 g proteína · 72 g HC · 1,5 g grasa por 100 g.",
      "state": "seco",
      "nutrition_100": {
        "kcal": 361,
        "protein": 13,
        "carbs": 72,
        "fat": 1.5
      }
    },
    "A052": {
      "name": "Pepino",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "",
      "state": "crudo"
    },
    "A053": {
      "name": "Mozzarella rallada",
      "source": "Lafuente / etiqueta aportada",
      "pack_g": null,
      "pack_unit": "bolsa",
      "pack_notes": "283 kcal · 21 g proteína · 2,5 g HC · 21 g grasa por 100 g.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 283,
        "protein": 21,
        "carbs": 2.5,
        "fat": 21
      }
    },
    "A054": {
      "name": "Salsa de tomate datterino con albahaca",
      "source": "Mercadona",
      "pack_g": 400,
      "pack_unit": "tarro",
      "pack_notes": "Tarro 400 g. Salsa de tomate datterino con albahaca Hacendado: 34 kcal · 1,1 g proteína · 5,8 g HC · 0,5 g grasas por 100 g. Valores de la etiqueta del producto.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 34,
        "protein": 1.1,
        "carbs": 5.8,
        "fat": 0.5
      }
    },
    "A055": {
      "name": "Pimiento verde",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Usado en REC-030.",
      "state": "crudo"
    },
    "A056": {
      "name": "Pimiento rojo",
      "source": "Genérico",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Usado en REC-030.",
      "state": "crudo"
    },
    "A057": {
      "name": "Ñoquis de patata Hacendado",
      "source": "Mercadona",
      "pack_g": 500,
      "pack_unit": "paquete",
      "pack_notes": "Etiqueta aportada: 174 kcal · 4,5 g proteína · 37,6 g HC · 0,4 g grasa por 100 g.",
      "state": "producto"
    },
    "A058": {
      "name": "Caldo de pollo Hacendado",
      "source": "Mercadona",
      "pack_g": 1000,
      "pack_unit": "ml",
      "pack_notes": "Etiqueta Hacendado: 11 kcal · 0,4 g proteína · 0,5 g HC · 0,8 g grasa · 0,75 g sal por 100 ml (equivalencia 1 ml≈1 g).",
      "state": "producto",
      "nutrition_100": {
        "kcal": 11,
        "protein": 0.4,
        "carbs": 0.5,
        "fat": 0.8
      }
    },
    "A059": {
      "name": "Pan integral 100% espelta",
      "source": "Mercadona / referencia ya usada en REC-012",
      "pack_g": null,
      "pack_unit": "rebanada",
      "pack_notes": "2 rebanadas = 70 g. Valores nutricionales inferidos de la receta original para conservar sus macros de referencia.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 240.49295774647888,
        "protein": 11.126760563380282,
        "carbs": 35.21126760563381,
        "fat": 4.366197183098592
      }
    },
    "A060": {
      "name": "Pan de cristal redondo 100% natural",
      "source": "Mercadona",
      "pack_g": 240,
      "pack_unit": "paquete",
      "pack_notes": "Paquete de 4 unidades; 60 g por pan. 228,3 kcal · 7,3 g proteína · 43 g HC · 2,3 g grasa por 100 g.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 228.3,
        "protein": 7.3,
        "carbs": 43,
        "fat": 2.3
      }
    },
    "A061": {
      "name": "Preparado crujiente Hacendado",
      "source": "Mercadona",
      "pack_g": 400,
      "pack_unit": "paquete",
      "pack_notes": "368 kcal · 8,5 g proteína · 79,9 g HC · 0,9 g grasa por 100 g.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 368,
        "protein": 8.5,
        "carbs": 79.9,
        "fat": 0.9
      }
    },
    "A062": {
      "name": "Otra fruta",
      "source": "Genérico / valor orientativo",
      "pack_g": null,
      "pack_unit": "pieza",
      "pack_notes": "Para REC-024: 1 pieza de fruta adicional. Se contabilizan 150 g con un valor medio orientativo; los macros reales dependen de la fruta elegida.",
      "state": "crudo",
      "nutrition_100": {
        "kcal": 50,
        "protein": 0.5,
        "carbs": 12.5,
        "fat": 0.2
      }
    },
    "A063": {
      "name": "Salsa de yogur casera",
      "source": "Preparación Nutriplan",
      "pack_g": 137,
      "pack_unit": "lote",
      "pack_notes": "Lote: 120 g yogur griego ligero + 8 g AOVE + 6 g limón + 1 g pimienta + 1 g ajo en polvo + 1 g sal. Cilantro al gusto.",
      "state": "preparado",
      "nutrition_100": {
        "kcal": 110.3,
        "protein": 5.29,
        "carbs": 5.42,
        "fat": 7.62
      }
    },
    "A064": {
      "name": "Solomillo de pavo",
      "source": "Mercadona / Nutriplan",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Peso en crudo. Referencia actual usada en Nutriplan: 92 kcal · 22 g proteína · 0,8 g HC · 0 g grasa por 100 g.",
      "state": "crudo",
      "nutrition_100": {
        "kcal": 92,
        "protein": 22,
        "carbs": 0.8,
        "fat": 0
      }
    },
    "A065": {
      "name": "Jamón cocido extra 92%",
      "source": "Mercadona / etiqueta aportada",
      "pack_g": 200,
      "pack_unit": "paquete",
      "pack_notes": "102 kcal · 19 g proteína · 0,9 g HC · 2,5 g grasa por 100 g. 92% jamón.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 102,
        "protein": 19,
        "carbs": 0.9,
        "fat": 2.5
      }
    },
    "A066": {
      "name": "Tomate frito con aceite de oliva",
      "source": "Mercadona / etiqueta aportada",
      "pack_g": 210,
      "pack_unit": "brick",
      "pack_notes": "77 kcal · 1,5 g proteína · 9,5 g HC · 3,5 g grasa por 100 g.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 77,
        "protein": 1.5,
        "carbs": 9.5,
        "fat": 3.5
      }
    },
    "A067": {
      "name": "Chocolate negro 85%",
      "source": "Mercadona / etiqueta aportada",
      "pack_g": 100,
      "pack_unit": "tableta",
      "pack_notes": "Etiqueta aportada: 597 kcal · 12 g proteína · 20 g HC · 49 g grasa · 14 g fibra · 14 g azúcares · 0,03 g sal por 100 g. 2 onzas = 16 g (8 g por onza).",
      "state": "producto",
      "nutrition_100": {
        "kcal": 597,
        "protein": 12,
        "carbs": 20,
        "fat": 49
      }
    },
    "A068": {
      "name": "Papel de arroz",
      "source": "Etiqueta aportada",
      "pack_g": null,
      "pack_unit": "paquete",
      "pack_notes": "Etiqueta aportada: 350 kcal · 1,0 g proteína · 85 g HC · 0,5 g grasa · 0 g azúcares · 0,83 g sal por 100 g. 2 hojas ≈ 20 g.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 350,
        "protein": 1,
        "carbs": 85,
        "fat": 0.5
      }
    },
    "A069": {
      "name": "Pan de molde integral de espelta",
      "source": "Etiqueta aportada",
      "pack_g": 550,
      "pack_unit": "paquete",
      "pack_notes": "240 kcal · 12 g proteína · 35 g HC · 4,1 g grasa · 7,4 g fibra por 100 g. 2 rebanadas usadas en la ración = 74 g.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 240,
        "protein": 12,
        "carbs": 35,
        "fat": 4.1
      }
    },
    "A070": {
      "name": "Margarina light",
      "source": "Etiqueta aportada",
      "pack_g": 500,
      "pack_unit": "tarrina",
      "pack_notes": "368 kcal · 40 g grasa · 1,9 g HC · <0,5 g proteína por 100 g.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 368,
        "protein": 0.4,
        "carbs": 1.9,
        "fat": 40
      }
    },
    "A071": {
      "name": "Leche desnatada",
      "source": "Nutriplan / valor usado en café con leche",
      "pack_g": 1000,
      "pack_unit": "ml",
      "pack_notes": "35,2 kcal · 3,3 g proteína · 4,9 g HC · 0,2 g grasa por 100 ml.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 35.2,
        "protein": 3.3,
        "carbs": 4.9,
        "fat": 0.2
      }
    },
    "A073": {
      "name": "Pechuga de pollo cocinada air fryer",
      "source": "Tabla propia",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Pesar después de cocinar. Referencia provisional: 165 kcal · 31 g proteína · 0 g HC · 3,6 g grasa por 100 g; ajustar si se mide una merma propia.",
      "state": "cocinado",
      "nutrition_100": {
        "kcal": 165,
        "protein": 31,
        "carbs": 0,
        "fat": 3.6
      }
    },
    "A072": {
      "name": "Café soluble descafeinado Nescafé",
      "source": "Nescafé / aporte despreciable en la ración",
      "pack_g": null,
      "pack_unit": "bote",
      "pack_notes": "Se registra 1 cucharadita aprox. La energía del café solo se considera despreciable; las kcal de la bebida proceden de la leche.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 0,
        "protein": 0,
        "carbs": 0,
        "fat": 0
      }
    },
    "A074": {
      "name": "Jamón serrano",
      "source": "Etiqueta aportada",
      "pack_g": null,
      "pack_unit": "paquete",
      "pack_notes": "247,8 kcal · 33,5 g proteína · 1,0 g HC · 12,2 g grasa por 100 g. En esta receta se retira el tocino/grasa blanca visible antes de pesar y comer; por prudencia el cálculo mantiene los valores completos de la etiqueta.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 247.8,
        "protein": 33.5,
        "carbs": 1,
        "fat": 12.2
      }
    },
    "A075": {
      "name": "Arroz redondo Hacendado (seco)",
      "source": "Mercadona / etiqueta 2026",
      "pack_g": 1000,
      "pack_unit": "paquete",
      "pack_notes": "Pesar en seco. 344 kcal · 8,2 g proteínas · 75 g HC · 1 g grasas por 100 g. Tiempo orientativo envase: 15-20 min; en Castey se ha observado 35-45 min.",
      "state": "crudo",
      "nutrition_100": {
        "kcal": 344,
        "protein": 8.2,
        "carbs": 75,
        "fat": 1
      }
    },
    "A076": {
      "name": "Pimiento rojo y verde ultracongelado Hacendado",
      "source": "Mercadona / etiqueta 2026",
      "pack_g": 450,
      "pack_unit": "bolsa",
      "pack_notes": "Bolsa de mezcla de pimiento rojo y verde, pesar congelado. 28 kcal · 0,9 g proteínas · 4,5 g HC · 0,4 g grasas por 100 g.",
      "state": "congelado",
      "nutrition_100": {
        "kcal": 28,
        "protein": 0.9,
        "carbs": 4.5,
        "fat": 0.4
      }
    },
    "A077": {
      "name": "Caldo Paella Fácil de carne Gallina Blanca",
      "source": "Gallina Blanca / ficha del fabricante",
      "pack_g": 1000,
      "pack_unit": "ml",
      "pack_notes": "Registrar 1 g aproximadamente por 1 ml de caldo. 13 kcal · 0,5 g proteína · 0,9 g HC · 0,8 g grasa por 100 ml. Contiene aproximadamente 0,9 g de sal por 100 ml; no salar automáticamente.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 13,
        "protein": 0.5,
        "carbs": 0.9,
        "fat": 0.8
      }
    },
    "A078": {
      "name": "Carrilladas de cerdo al vino Hacendado (con salsa)",
      "source": "Mercadona / etiqueta fotografiada 17-11-2026",
      "pack_g": 700,
      "pack_unit": "envase",
      "pack_notes": "Plato preparado refrigerado; peso neto 700 g (carrilladas y salsa). Por 100 g: 123 kcal, 14 g proteínas, 1,8 g HC, 7 g grasa, 2,3 g saturadas, 1,3 g sal. Contiene sulfitos. Pesar el producto con salsa en la proporción servida. No es obligatorio usar el envase entero.",
      "state": "producto",
      "nutrition_100": {
        "kcal": 123,
        "protein": 14,
        "carbs": 1.8,
        "fat": 7
      }
    },
    "A079": {
      "name": "Patata fresca para microondas (peso en crudo)",
      "source": "Tabla nutricional genérica / estimación para patata cruda",
      "pack_g": null,
      "pack_unit": null,
      "pack_notes": "Pesar pelada y en crudo, antes de cocerla al microondas. Valores genéricos aproximados por 100 g; no se añade aceite salvo el ingrediente A006 de la receta.",
      "state": "crudo",
      "nutrition_100": {
        "kcal": 77,
        "protein": 2,
        "carbs": 17,
        "fat": 0.1
      }
    }
  },
  "version": "5.19 REC-049 selector envase entero o mitad"
};

/* =========================================================
   MENÚ CREPARÍS
   ---------------------------------------------------------
   Aquí viven TODOS los productos y precios del sitio.
   Para cambiar un precio, nombre o descripción, solo se
   edita este archivo. El diseño se actualiza solo.

   iconos posibles:  "favorita"  "queso"  "hoja"
   mas: [ {nombre, porcion, precio} ]  = renglones extra en la misma foto (ej. Limonada + Naranjada)
   estilo de tarjeta: "centrado" (crepas) o "linea" (bebidas)
   ========================================================= */

window.MENU = [
  {
    id: "saladas",
    estilo: "centrado",
    etiqueta: "Crepas",
    titulo: "Saladas",
    porcion: "110 grs",
    portada: "img/menu/portada-1.jpg",
    secciones: [
      {
        tipo: "arma",
        titulo: "1 ingrediente",
        precio: 110,
        nota: "¡Pregunta por nuestras recomendaciones!",
        destacado: "¡Atrévete a mezclar 3 o más ingredientes!"
      },
      {
        tipo: "lista",
        titulo: "Ingredientes extra",
        precio: 35,
        grupos: [
          {
            titulo: "",
            items: [
              "Arúgula (20 g)", "Berenjena (60 g)", "Calabaza (60 g)", "Pimiento (30 g)",
              "Tomate cherry (30 g)", "Espinacas baby (20 g)", "Piña (70 g)", "Jamón de pavo (60 g)",
              "Champiñones (120 g)", "Aceitunas negras (30 g)", "Salami (70 g)", "Portobello (40 g)",
              "Selva negra (60 g)", "Tomate deshidratado (30 g)", "Pepperoni (60 g)", "Pesto (30 g)",
              "Salsa pomodoro (30 g)"
            ]
          },
          {
            titulo: "Quesos",
            items: [
              "Queso manchego (100 g)", "Philadelphia (60 g)", "Cabra (60 g)",
              "Parmesano (30 g)", "Mozzarella (70 g)", "Roquefort (15 g)"
            ]
          }
        ]
      },
      {
        tipo: "renglones",
        titulo: "Ingrediente extra de especialidad",
        items: [
          { nombre: "Salmón ahumado", porcion: "70 g", precio: 100 },
          { nombre: "Pollo Pomodoro", porcion: "170 g", precio: 80 },
          { nombre: "Rajas de la Casa", porcion: "170 g", precio: 80 },
          { nombre: "Jamón Serrano", porcion: "50 g", precio: 100 },
          { nombre: "Chorizo Argentino", porcion: "130 g", precio: 100 },
          { nombre: "Espinacas Gourmet", porcion: "170 g", precio: 80 }
        ]
      },
      {
        tipo: "platillos",
        titulo: "Especialidades Saladas",
        items: [
          { nombre: "Vegetariana", porcion: "360 grs", precio: 180, iconos: ["hoja", "queso"], foto: "img/menu/saladas-06.jpg",
            descripcion: "Vegetales asados a la plancha: berenjena, calabaza, pimiento, portobello, tomate deshidratado, aceite de oliva y pimienta quebrada. Elige arúgula o espinaca baby." },
          { nombre: "Salmón ahumado", porcion: "260 grs", precio: 230, iconos: ["hoja"], foto: "img/menu/saladas-07.jpg",
            descripcion: "Láminas de salmón ahumado, queso philadelphia, acompañado de alcaparras, un toque de aceite de oliva y pimienta quebrada. Un toque de limón real. Elige arúgula o espinaca baby." },
          { nombre: "Rajas de la Casa", porcion: "380 grs", precio: 180, iconos: ["queso"], foto: "img/menu/saladas-08.jpg",
            descripcion: "Las tradicionales rajas con queso, elote y crema especial de Casa Creparís." },
          { nombre: "4 Quesos", porcion: "250 grs", precio: 180, foto: "img/menu/saladas-09.jpg",
            descripcion: "Una deliciosa mezcla de manchego, cabra, parmesano y roquefort." },
          { nombre: "Jamón Serrano", porcion: "280 grs", precio: 210, iconos: ["hoja", "queso"], foto: "img/menu/saladas-10.jpg",
            descripcion: "Jamón serrano, aceite de oliva y pimienta quebrada. Elige arúgula o espinaca baby." },
          { nombre: "Caprese", porcion: "280 grs", precio: 180, foto: "img/menu/saladas-11.jpg",
            descripcion: "Rodajas de mozzarella fresca gratinadas, cherrys por mitad, acompañado de un pesto especial." },
          { nombre: "Espinacas Gourmet", porcion: "380 grs", precio: 180, iconos: ["favorita", "queso"], foto: "img/menu/saladas-12.jpg",
            descripcion: "Carne molida sirloin, mezclada con espinacas y bañadas en salsa bechamel. Un clásico de Creparís." },
          { nombre: "Pollo Pomodoro", porcion: "380 grs", precio: 180, iconos: ["queso"], foto: "img/menu/saladas-13.jpg",
            descripcion: "Trozos de pollo, en salsa rústica de tomate y poro." },
          { nombre: "Choricrepa", porcion: "340 grs", precio: 210, iconos: ["favorita", "queso"], foto: "img/menu/saladas-14.jpg",
            descripcion: "Chorizo argentino a la plancha, acompañado con una salsa clásica de chimichurri." }
        ]
      },
      {
        tipo: "leyenda",
        items: [
          { icono: "queso", texto: "Elige el queso de tu preferencia (solo uno). Manchego (100 grs), cabra (60 grs) o philadelphia (60 grs)." },
          { icono: "hoja", texto: "Elige arúgula o espinaca baby (20 grs) (solo uno)." },
          { icono: "favorita", texto: "Las favoritas" }
        ]
      }
    ]
  },

  {
    id: "dulces",
    estilo: "centrado",
    etiqueta: "Crepas",
    titulo: "Dulces",
    porcion: "115 grs",
    portada: "img/menu/portada-2.jpg",
    secciones: [
      {
        tipo: "arma",
        titulo: "1 ingrediente",
        precio: 100,
        nota: "¡Pregunta por nuestras recomendaciones!",
        destacado: "¡Atrévete a mezclar 3 o más ingredientes!"
      },
      {
        tipo: "lista",
        titulo: "Ingredientes extra",
        precio: 20,
        grupos: [
          {
            titulo: "",
            items: [
              "Nutella (70 g)", "Cajeta (70 g)", "Lechera (60 g)", "Crema de cacahuate (60 g)",
              "Chantilly (45 g)", "Azúcar (20 g)", "Mantequilla (60 g)", "Almendras (20 g)",
              "Nuez (20 g)", "Fresas (60 g)", "Plátano (60 g)", "Kiwi (40 g)", "Manzana (70 g)",
              "Durazno (60 g)", "Mermelada fresa (40 g)", "Mermelada zarzamora (40 g)", "Philadelphia (60 g)"
            ]
          }
        ]
      },
      {
        tipo: "renglones",
        titulo: "Agrega gelato a tu crepa",
        items: [
          { nombre: "Gelato", porcion: "100 grs", precio: 70, detalle: "Oreo / Vainilla / Ferrero / Baileys / Chocomenta / De temporada" }
        ]
      },
      {
        tipo: "platillos",
        titulo: "Especialidades Dulces",
        items: [
          { nombre: "Banane Sucrée", porcion: "295 grs", precio: 180, iconos: ["favorita"], foto: "img/menu/dulces-06.jpg",
            descripcion: "Rodajas de plátano macho caramelizado, coronado con nuez garapiñada y un toque de lechera y canela." },
          { nombre: "Crêpe Suzette", porcion: "280 grs", precio: 160, foto: "img/menu/dulces-07.jpg",
            descripcion: "Clásico francés, nuestra deliciosa crepa bañada en salsa de naranja, coronada con supremas y ralladura de naranja." },
          { nombre: "La Femme d'Argent", porcion: "278 grs", precio: 180, iconos: ["favorita"], foto: "img/menu/dulces-08.jpg",
            descripcion: "Exquisita combinación de nutella con philadelphia, acompañada de manzana y almendras flameadas con licor de almendras." },
          { nombre: "Crêpe Flamme", porcion: "320 grs · 50 ml", precio: 160, foto: "img/menu/dulces-09.jpg",
            descripcion: "Deliciosa base de nuestra tradicional crepa con queso philadelphia combinada con una fruta de tu elección cocida y caramelizada, con un toque de canela, flameada con brandy. Manzana, fresa, plátano, kiwi o durazno." },
          { nombre: "Peras al Tinto", porcion: "350 grs · 75 ml", precio: 180, foto: "img/menu/dulces-10.jpg",
            descripcion: "Medias lunas de peras tiernas, salseadas con una reducción de vino tinto, con un toque de queso de cabra para contrastar sabor y almendras fileteadas." },
          { nombre: "Charlotte", porcion: "200 grs", precio: 180, foto: "img/menu/dulces-11.jpg",
            descripcion: "Inspirada en el clásico pay de limón: relleno de carlota, curd de limón y coronada con merengue. Cremosa, cítrica y deliciosa." }
        ]
      },
      {
        tipo: "leyenda",
        items: [ { icono: "favorita", texto: "Las favoritas" } ]
      }
    ]
  },

  {
    id: "entradas",
    estilo: "centrado",
    etiqueta: "",
    titulo: "Entradas",
    portada: "img/menu/portada-3.jpg",
    secciones: [
      {
        tipo: "platillos",
        items: [
          { nombre: "Ensalada Carolina", porcion: "300 grs", precio: 190, foto: "img/menu/entradas-02.jpg",
            descripcion: "Arúgula y espinaca baby, pimiento fresco, jamón serrano, durazno en almíbar, parmesano uruguayo, almendras fileteadas, portobello balsámico, tomate deshidratado, cherry y una deliciosa vinagreta de mostaza miel." },
          { nombre: "Ensalada Biarritz", porcion: "280 grs", precio: 190, foto: "img/menu/entradas-03.jpg",
            descripcion: "Mix de lechugas, cabra empanizada en ajonjolí con miel, palmito, fresa, durazno y nuez garapiñada. Acompañada de vinagreta de frutos rojos." },
          { nombre: "Tabla de quesos y carnes frías", porcion: "350 grs", precio: 350, foto: "img/menu/entradas-04.jpg",
            descripcion: "Queso gouda 80 grs, parmesano 30 grs, cabra 40 grs, jamón serrano 50 grs, jamón selva negra 50 grs. Acompañado con fresas, aceituna, arúgula y crocante de crepa." }
        ]
      }
    ]
  },

  {
    id: "calientes",
    estilo: "linea",
    etiqueta: "Bebidas",
    titulo: "Calientes",
    porcion: "250 ml",
    portada: "img/menu/portada-7.jpg",
    secciones: [
      {
        tipo: "platillos",
        items: [
          { nombre: "Americano", precio: 60, foto: "img/menu/calientes-02.jpg" },
          { nombre: "Espresso sencillo", precio: 30, foto: "img/menu/calientes-03.jpg" },
          { nombre: "Espresso doble", precio: 40 },
          { nombre: "Té", precio: 40, descripcion: "Verde, manzanilla.", foto: "img/menu/calientes-04.jpg" },
          { nombre: "Capuchino", precio: 70, foto: "img/menu/calientes-05.jpg" },
          { nombre: "Taro", precio: 80, foto: "img/menu/calientes-06.jpg" },
          { nombre: "Chai", precio: 80, foto: "img/menu/calientes-07.jpg" },
          { nombre: "Affogato", precio: 120, descripcion: "Perfecta combinación de nuestro gelato de vainilla con un shot de espresso.", foto: "img/menu/calientes-08.jpg" },
          { nombre: "Latte", precio: 70, foto: "img/menu/calientes-09.jpg" },
          { nombre: "Matcha latte", precio: 80, foto: "img/menu/calientes-10.jpg" },
          { nombre: "Chocochino", precio: 80, foto: "img/menu/calientes-11.jpg" }
        ]
      },
      {
        tipo: "renglones",
        titulo: "Leches & Matices",
        items: [
          { nombre: "Soya, almendras, coco", porcion: "90 ml", precio: 15 },
          { nombre: "Deslactosada light", porcion: "90 ml", precio: 10 },
          { nombre: "Shot extra de café", porcion: "30 ml", precio: 15 },
          { nombre: "Esencias", porcion: "30 ml", precio: 15, detalle: "Caramelo, chocolate oscuro, vainilla" },
          { nombre: "Decaf", porcion: "30 ml", precio: 5 }
        ]
      }
    ]
  },

  {
    id: "frias",
    estilo: "linea",
    etiqueta: "Bebidas",
    titulo: "Frías",
    portada: "img/menu/portada-8.jpg",
    secciones: [
      {
        tipo: "platillos",
        items: [
          { nombre: "Malteadas", porcion: "350 ml", precio: 130, descripcion: "Ferrero / Vainilla / Oreo / Baileys / Chocomenta", foto: "img/menu/frias-02.jpg" },
          { nombre: "Smoothies", porcion: "350 ml", precio: 100, descripcion: "Frutos rojos / Maracuyá / Mango. Base agua o base leche.", foto: "img/menu/frias-03.jpg" },
          { nombre: "Frappés", porcion: "350 ml", precio: 100, descripcion: "Caramelo / Moka / Oreo / Taro / Original / Chai / Matcha", foto: "img/menu/frias-04.jpg" },
          { nombre: "Tisanas", porcion: "Frío 350 ml · Caliente 250 ml", precio: 70, descripcion: "Frutos primavera: fresas, kiwi, arándano. Frutos del bosque: frambuesa, zarzamora, fresa, piña.", foto: "img/menu/frias-05.jpg" },
          { nombre: "Tisanas frappé", porcion: "350 ml", precio: 90, descripcion: "Frutos primavera: fresas, kiwi, arándano. Frutos del bosque: frambuesa, zarzamora, fresa, piña.", foto: "img/menu/frias-06.jpg" },
          { nombre: "Cold Brew", porcion: "300 ml", precio: 60, descripcion: "Vainilla o Citric (limón / naranja).", foto: "img/menu/frias-07.jpg" },
          { nombre: "Soda italiana", porcion: "350 ml", precio: 70, descripcion: "Arándano / Mandarina / Manzana verde", foto: "img/menu/frias-08.jpg" },
          { nombre: "Limonada", porcion: "450 ml", precio: 70, foto: "img/menu/frias-09.jpg", descripcion: "Mineral o natural.",
            mas: [{ nombre: "Naranjada", porcion: "450 ml", precio: 70 }] },
          { nombre: "Horchata rosa", precio: 60, descripcion: "Agua fresca.", foto: "img/menu/frias-14.jpg" },
          { nombre: "Agua fresca de pepino menta", precio: 60 },
          { nombre: "Maracuyá", porcion: "450 ml", precio: 80, descripcion: "Mineral.", foto: "img/menu/frias-11.jpg" },
          { nombre: "Perrier", porcion: "330 ml", precio: 55, foto: "img/menu/frias-10.jpg" },
          { nombre: "Topochico", porcion: "355 ml", precio: 45, descripcion: "*Rusa (limón + sal) + $20" },
          { nombre: "Chocomilk", porcion: "450 ml", precio: 70, foto: "img/menu/frias-12.jpg" },
          { nombre: "Chai frío", porcion: "450 ml", precio: 80, foto: "img/menu/frias-13.jpg" }
        ]
      }
    ]
  },

  {
    id: "cocktail",
    estilo: "linea",
    etiqueta: "",
    titulo: "Cocktail",
    portada: "img/menu/portada-4.jpg",
    secciones: [
      {
        tipo: "platillos",
        items: [
          { nombre: "Sangría", porcion: "450 ml", precio: 140, foto: "img/menu/cocktail-02.jpg" },
          { nombre: "Clericot", porcion: "450 ml", precio: 150, foto: "img/menu/cocktail-03.jpg" },
          { nombre: "Aperol Spritz", porcion: "450 ml", precio: 170, foto: "img/menu/cocktail-04.jpg" }
        ]
      }
    ]
  },

  {
    id: "cerveza",
    etiqueta: "",
    titulo: "Cerveza",
    portada: "img/menu/portada-5.jpg",
    secciones: [
      {
        tipo: "renglones",
        items: [
          { nombre: "Bohemia obscura", porcion: "355 ml", precio: 80 },
          { nombre: "Bohemia cristal", porcion: "355 ml", precio: 80 },
          { nombre: "Miller High Life", porcion: "355 ml", precio: 80 },
          { nombre: "Colimita", porcion: "355 ml", precio: 90 },
          { nombre: "Piedra Lisa", porcion: "355 ml", precio: 90 },
          { nombre: "Ticus", porcion: "355 ml", precio: 90 }
        ]
      }
    ]
  },

  {
    id: "vino",
    etiqueta: "",
    titulo: "Vino",
    portada: "img/menu/portada-6.jpg",
    secciones: [
      {
        tipo: "vinos",
        columnas: ["Copa (150 ml)", "Botella (750 ml)"],
        items: [
          { nombre: "Beringer Rosado", uva: "Zinfandel", pais: "Estados Unidos", copa: 95, botella: 450 },
          { nombre: "Donelli", uva: "Lambrusco", pais: "Italia", copa: 80, botella: 350 },
          { nombre: "Di Gabriele", uva: "Merlot", pais: "Italia", copa: 90, botella: 430 },
          { nombre: "Di Gabriele", uva: "Pinot Grigio", pais: "Italia", copa: 80, botella: 380 }
        ]
      }
    ]
  }
];

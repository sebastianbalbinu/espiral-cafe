/* ============================================================
   SORBOS · la revista cafetera semanal de Espiral Café
   Cada semana se agrega una edición NUEVA AL PRINCIPIO de la lista.
   La primera de la lista es la que sale en el Inicio.
   Campos:
     numero, fecha (AAAA-MM-DD), titulo, resumen
     portada: ilustración de la portada (img/ilustraciones/...)
     enBreve: 3 frases cortas (el "en 30 segundos")
     precio: { fecha, carga (pesos por carga de 125 kg), ny (centavos de dólar por libra), fuente }
     secciones: [{ tema, titulo, texto: [párrafos], destacado (frase grande, opcional), fuentes: [{ nombre, url }] }]
     preguntas: [{ p, opciones: [...], bien: índice de la correcta, dato }]
   ============================================================ */

const FNC_PRECIO = 'https://federaciondecafeteros.org/wp-content/uploads/2026/03/precio_cafe.pdf';

const EDICIONES = [
  {
    numero: 1,
    fecha: '2026-12-30',
    titulo: 'Menos café en Colombia, cosecha récord en el mundo y un mundial en Bogotá',
    resumen: 'El precio de la carga, la caída de la producción, la nueva variedad Fronterra y lo que viene en 2027.',
    portada: 'img/ilustraciones/v60.svg',
    enBreve: [
      'La carga de café pergamino quedó en $2.190.000 el 30 de diciembre, según la Federación.',
      'Colombia produjo 13 % menos café en el último año, y Cenicafé lanzó Fronterra, una variedad para tierras más bajas.',
      'En 2027 Bogotá recibe el World of Coffee y dos campeonatos mundiales: la primera vez en Suramérica.'
    ],
    precio: { fecha: '2026-12-30', carga: 2190000, ny: 283.75, fuente: FNC_PRECIO },
    secciones: [
      {
        tema: 'Precio',
        titulo: 'El precio de la semana',
        texto: [
          'La Federación Nacional de Cafeteros fijó el 30 de diciembre un precio de referencia de $2.190.000 por carga de 125 kilos de café pergamino seco. Ese día el contrato C de la bolsa de Nueva York cerró en 283,75 centavos de dólar por libra.',
          'Fue un año duro para quien cultiva. Según la Unión de Cafeteros de Colombia, el precio internacional bajó cerca de 24 % entre octubre de 2025 y octubre de 2026, y el peso se revaluó cerca de 20 %. Por eso, por cada carga entran menos pesos que hace un año.'
        ],
        fuentes: [
          { nombre: 'Federación Nacional de Cafeteros', url: FNC_PRECIO },
          { nombre: 'Infobae', url: 'https://www.infobae.com/colombia/2026/12/07/colombia-produjo-menos-cafe-en-noviembre-de-2026-y-enciende-las-alarmas-en-el-sector-se-anuncian-movilizaciones-en-2027-ante-la-crisis/' }
        ]
      },
      {
        tema: 'Colombia',
        titulo: 'Hubo menos café, y llega una variedad nueva',
        destacado: 'Fronterra: una variedad nueva para las fincas entre 800 y 1.200 metros.',
        texto: [
          'Entre diciembre de 2025 y noviembre de 2026 Colombia produjo 12,39 millones de sacos de 60 kilos, 13 % menos que el año anterior, según cifras de la Federación. Solo en noviembre la producción bajó 13 % y las exportaciones 12 %.',
          'En el Congreso Cafetero, que terminó el 4 de diciembre, Cenicafé presentó Fronterra: una variedad resistente pensada para zonas más bajas, entre 800 y 1.200 metros sobre el nivel del mar. El Gobierno anunció apoyo para renovar 80.000 hectáreas de cafetales.',
          'Y un dato para la agenda: la Federación cumple 100 años en 2027.'
        ],
        fuentes: [
          { nombre: 'Infobae', url: 'https://www.infobae.com/colombia/2026/12/07/colombia-produjo-menos-cafe-en-noviembre-de-2026-y-enciende-las-alarmas-en-el-sector-se-anuncian-movilizaciones-en-2027-ante-la-crisis/' },
          { nombre: 'Cambio', url: 'https://cambiocolombia.com/congreso-nacional-de-cafeteros-2026-anuncios-100-anos-federacion' }
        ]
      },
      {
        tema: 'Productores',
        titulo: 'Los cafeteros anuncian movilizaciones para 2027',
        texto: [
          'La Unión de Cafeteros de Colombia anunció que prepara movilizaciones hacia un paro nacional en 2027. Dice que 550.000 familias están en crisis por la caída del precio, el dólar barato, el clima y una cosecha más pequeña.',
          'Entre lo que piden: usar el fondo de estabilización cuando el precio cae, actualizar los costos de producción por región y más control al contrabando y al café importado.'
        ],
        fuentes: [
          { nombre: 'Infobae', url: 'https://www.infobae.com/colombia/2026/12/07/colombia-produjo-menos-cafe-en-noviembre-de-2026-y-enciende-las-alarmas-en-el-sector-se-anuncian-movilizaciones-en-2027-ante-la-crisis/' }
        ]
      },
      {
        tema: 'Mundo',
        titulo: 'El mundo espera una cosecha récord',
        texto: [
          'El Departamento de Agricultura de Estados Unidos (USDA) calcula que el mundo producirá 191,6 millones de sacos en la cosecha 2026/27, la mayor de la historia. Brasil también tendría su récord, con 72,5 millones, y para Colombia espera una recuperación a 13,4 millones.',
          'El robusta, el café que más se usa en solubles y mezclas, cayó a mediados de diciembre a su precio más bajo en tres años, por la gran cosecha que se espera en Vietnam.'
        ],
        fuentes: [
          { nombre: 'Perfect Daily Grind', url: 'https://perfectdailygrind.com/2026/12/coffee-news-recap-18-december-2026/' }
        ]
      },
      {
        tema: 'Competencias',
        titulo: 'Un mundial de café en Bogotá',
        destacado: 'Por primera vez, el World of Coffee llega a Suramérica.',
        texto: [
          'Del 30 de septiembre al 2 de octubre de 2027, Bogotá será sede del World of Coffee, la gran feria de la Specialty Coffee Association (SCA). Allí se jugarán el Mundial de Métodos de Filtrado (World Brewers Cup) y el Mundial de Catadores (Cup Tasters). Es la primera vez que este evento llega a Suramérica.',
          'El Campeonato Mundial de Barismo de 2027 será en Tokio, Japón, a finales de abril.'
        ],
        fuentes: [
          { nombre: 'World Coffee Championships', url: 'https://wcc.coffee/' },
          { nombre: 'SCA', url: 'https://sca.coffee/latest-news-announcements/world-of-coffee-and-the-world-brewers-cup-head-to-bogot-colombia-in-2027' }
        ]
      },
      {
        tema: 'Para tu taza',
        titulo: 'Qué tiene que ver esto con tu café',
        texto: [
          'Detrás de cada bolsa hay una familia que cultiva. Cuando compras café tostado en Colombia, como el que tuestan las caficultoras de Espiral en Antioquia, el valor del tueste también se queda en el campo.'
        ],
        fuentes: []
      }
    ],
    preguntas: [
      { p: '¿Cuántos kilos tiene una carga de café pergamino?', opciones: ['60 kilos', '125 kilos', '250 kilos'], bien: 1, dato: 'La carga es de 125 kilos. El saco de exportación es de 60.' },
      { p: '¿Cómo se llama la variedad nueva de Cenicafé?', opciones: ['Castillo', 'Fronterra', 'Tabi'], bien: 1, dato: 'Fronterra, pensada para fincas entre 800 y 1.200 metros.' },
      { p: '¿Dónde será el Mundial de Barismo 2027?', opciones: ['Bogotá', 'Tokio', 'Milán'], bien: 1, dato: 'En Tokio. A Bogotá llegan los mundiales de filtrados y de catadores.' }
    ]
  }
];

/* Fechas que se cuentan en el Inicio */
const CUENTA_REGRESIVA = { nombre: 'World of Coffee Bogotá', fecha: '2027-09-30' };

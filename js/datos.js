/* =========================================================
   DATOS DE ESPIRAL CAFÉ
   Aquí cambias precios, productos, colores y entradas del blog.
   - precio: número sin puntos (50000 = $50.000).
   - precio: null  -> la web muestra "Precio por confirmar".
   ========================================================= */

const TIENDA = {
  nombre: 'Espiral Café',
  whatsapp: '573206108163',          // 57 + número, sin espacios
  instagram: 'espiralcafetostadoo',
  ciudades: ['Medellín', 'Envigado', 'Itagüí', 'Sabaneta', 'Bello', 'La Estrella', 'El Retiro', 'Támesis', 'Otra'],
  pagos: ['Efectivo al recibir', 'Nequi', 'Transferencia Bancolombia'],
  notaEnvio: 'Domicilio gratis en Medellín desde la segunda unidad. Para otros municipios te confirmamos el valor por WhatsApp.'
};

/* Perfil del café (aparece en el inicio) */
const PERFIL = { altura: '1.850', proceso: 'Lavado tradicional', tueste: 'Medio, fresco', notas: ['Naranja', 'Chocolate', 'Panela'] };

/* Café: cada uno tiene opciones de molienda */
const MOLIENDAS = ['Molido medio (greca, filtro)', 'Molido grueso (prensa francesa)', 'Molido fino (espresso)', 'En grano'];

const CAFES = [
  {
    id: 'cafe-250',
    nombre: 'Café Espiral 250 g',
    corto: '250 g',
    detalle: 'Media libra de café de especialidad tostado fresco. Notas de naranja, chocolate y panela.',
    precio: 25000,
    foto: 'img/fotos/bolsa-250.webp',
    etiqueta: 'Para probar',
    bolsas: 1
  },
  {
    id: 'cafe-500',
    nombre: 'Libra Espiral · 2 bolsas de 250 g',
    corto: '500 g',
    detalle: 'Dos bolsas de 250 g: una para vos y otra para regalar. Domicilio gratis en Medellín.',
    precio: 50000,
    foto: 'img/fotos/libra-2x250.webp',
    etiqueta: 'Más pedido',
    bolsas: 2
  },
  {
    id: 'cafe-5lb',
    nombre: 'Café al por mayor · 5 libras',
    corto: '5 libras',
    detalle: 'Para cafeterías, oficinas y negocios. Tostado a pedido, según disponibilidad de lotes.',
    precio: null,
    foto: 'img/fotos/mayor-5lb.webp',
    etiqueta: 'Por mayor',
    bolsas: 5
  }
];

/* Métodos y accesorios */
const ACCESORIOS = [
  { id: 'prensa', nombre: 'Prensa francesa', detalle: 'Vidrio y acero, 600 ml. La forma más fácil de un buen café.', precio: null, dibujo: 'prensa', foto: 'img/metodos/prensa.webp' }
];

/* Personalizador: Espiranimales (archivos en img/espiranimales) */
const ESPIRANIMALES = [
  { id: 'tigrillo', nombre: 'Tigrillo lanudo', cientifico: 'Leopardus pardinoides', estampa: 'img/estampas/tigrillo.webp' },
  { id: 'oso-andino', nombre: 'Oso andino', cientifico: 'Tremarctos ornatus', estampa: 'img/estampas/oso-andino.webp' },
  { id: 'oropendola', nombre: 'Oropéndola crestada', cientifico: 'Psarocolius decumanus', estampa: 'img/estampas/oropendola.webp' },
  { id: 'buho', nombre: 'Búho currucutú', cientifico: 'Megascops choliba', estampa: 'img/estampas/buho.webp' }
];

const PRENDAS = [
  { id: 'camiseta', nombre: 'Camiseta', precio: 60000 }
];

/* Promoción: 2 camisetas por $100.000 (se aplica sola en el pedido) */
const PROMO_CAMISETAS = { cantidad: 2, precio: 100000, texto: '2 por $100.000' };

/* Combo: 4 bolsas de café de 250 g (1 kg) + 1 camiseta */
const COMBO = { nombre: 'Combo Espiral', precio: 119000, bolsas: 4, texto: '1 kg de café (4 bolsas de 250 g) + tu camiseta' };

/* Cortes y colores reales de las camisetas (tela fría).
   esquema = carpeta en img/camisetas/ con los estampados a color para esa tela */
const CORTES = [
  { id: 'hombre', nombre: 'Hombre', detalle: 'Praga · tela fría premium' },
  { id: 'mujer', nombre: 'Mujer', detalle: 'Básica · tela fría premium' }
];
const COLORES_CAMISETA = {
  hombre: [
    { id: 'negro', nombre: 'Negro', hex: '#1C1C1C', esquema: 'negro' },
    { id: 'verde-militar', nombre: 'Verde militar', hex: '#263423', esquema: 'verde-militar' },
    { id: 'cafe', nombre: 'Café', hex: '#8B5E47', esquema: 'cafe' },
    { id: 'camel', nombre: 'Camel', hex: '#E7D2B5', esquema: 'camel' },
    { id: 'beige', nombre: 'Beige', hex: '#EEEAE1', esquema: 'beige' }
  ],
  mujer: [
    { id: 'negra', nombre: 'Negra', hex: '#28201D', esquema: 'negro' },
    { id: 'verde-militar', nombre: 'Verde militar', hex: '#364332', esquema: 'verde-militar' },
    { id: 'caqui', nombre: 'Caqui', hex: '#D69575', esquema: 'camel' },
    { id: 'camel', nombre: 'Camel', hex: '#E5C4A5', esquema: 'camel' },
    { id: 'blanca', nombre: 'Blanca', hex: '#E7E2DE', esquema: 'beige' }
  ]
};

/* Camisetas que se muestran en el estante del inicio: { corte, color, animal } */
const VITRINA = [
  { corte: 'hombre', color: 'negro', animal: 'buho' },
  { corte: 'mujer', color: 'verde-militar', animal: 'oropendola' },
  { corte: 'hombre', color: 'cafe', animal: 'oso-andino' },
  { corte: 'mujer', color: 'caqui', animal: 'tigrillo' },
  { corte: 'hombre', color: 'camel', animal: 'tigrillo' },
  { corte: 'mujer', color: 'blanca', animal: 'oso-andino' },
  { corte: 'hombre', color: 'verde-militar', animal: 'oropendola' },
  { corte: 'mujer', color: 'camel', animal: 'oropendola' }
];

/* Colección: una lámina por Espiranimal, como un lookbook */
const COLECCION = [
  { animal: 'buho', corte: 'hombre', color: 'negro', historia: 'Pequeño y nocturno. Se oye al caer la tarde en los bosques de Antioquia.' },
  { animal: 'oropendola', corte: 'hombre', color: 'verde-militar', historia: 'Teje nidos colgantes que se mecen en lo alto de los árboles.' },
  { animal: 'oso-andino', corte: 'hombre', color: 'cafe', historia: 'El único oso de Suramérica. Guardián del bosque de niebla.' },
  { animal: 'tigrillo', corte: 'hombre', color: 'camel', historia: 'Un felino pequeño y esquivo de las montañas andinas.' }
];

/* Fotos de modelos con la camiseta puesta */
const MODELOS = [
  { foto: 'img/modelos/hombre-buho-negro-espalda.webp', texto: 'Búho · negro' },
  { foto: 'img/modelos/mujer-buho-negro-frente.webp', texto: 'Logo al pecho' },
  { foto: 'img/modelos/mujer-buho-negro-espalda.webp', texto: 'Espalda' },
  { foto: 'img/modelos/hombre-buho-negro-frente.webp', texto: 'Tela fría' }
];

const TALLAS = ['S', 'M', 'L', 'XL'];

/* Blog: la entrada más nueva va primero.
   Campos opcionales: autor: 'Tu nombre', foto: 'img/blog/foto.webp' */
const BLOG = [
  {
    id: 'prensa-francesa',
    titulo: 'Cómo preparar café en prensa francesa',
    fecha: '2026-12-19',
    tema: 'Preparación',
    resumen: 'Cuatro minutos, agua caliente y café molido grueso. Así de fácil.',
    texto: [
      'La prensa francesa es el método más sencillo para un café con cuerpo y sabor. No necesitas filtros de papel ni máquinas.',
      'Usa más o menos 1 parte de café por 15 de agua: para 600 ml, unos 40 gramos de café (4 cucharadas colmadas). Pídelo molido grueso.',
      'Calienta el agua hasta que empiece a hervir y déjala reposar un minuto. Échala sobre el café, revuelve suave y tapa sin bajar el émbolo.',
      'Espera 4 minutos. Baja el émbolo despacio y sirve de una vez, para que el café no se siga extrayendo y se ponga amargo.'
    ]
  },
  {
    id: 'guardar-cafe',
    titulo: '¿En grano o molido? Cómo guardar tu café',
    fecha: '2026-12-18',
    tema: 'Consejos',
    resumen: 'El aire, la luz y la humedad le quitan sabor. Te contamos cómo cuidarlo.',
    texto: [
      'El café en grano conserva su aroma por más tiempo, porque el molido tiene más superficie en contacto con el aire.',
      'Si lo compras molido, ciérralo bien después de cada uso y guárdalo en un frasco hermético, lejos de la luz y del calor de la estufa.',
      'No lo guardes en la nevera: la humedad y los olores de otros alimentos lo dañan.',
      'Lo ideal es tomártelo en las primeras semanas después del tueste, cuando tiene más aroma.'
    ]
  },
  {
    id: 'especialidad',
    titulo: '¿Qué es el café de especialidad?',
    fecha: '2026-12-17',
    tema: 'Cultura del café',
    resumen: 'No es solo un nombre bonito: es una forma de cultivar, seleccionar y tostar.',
    texto: [
      'Se llama café de especialidad al que obtiene 80 puntos o más en una catación profesional, siguiendo los criterios de la Specialty Coffee Association.',
      'Para llegar ahí, el grano se cosecha maduro, se selecciona a mano y se cuida en cada paso, desde la finca hasta el tueste.',
      'El resultado es un café más dulce y con sabores que se pueden reconocer, como frutas, chocolate o panela, sin necesidad de mucho azúcar.'
    ]
  }
];

/* Calculadora de recetas: ratio = gramos de agua por cada gramo de café */
const METODOS = [
  { foto: 'img/metodos/prensa.webp', id: 'prensa', nombre: 'Prensa francesa', ratio: 15, molienda: 'gruesa', temp: '92 a 96 °C', tiempo: '4 minutos',
    pasos: ['Echa el café molido grueso en la prensa.', 'Agrega el agua caliente y revuelve suave.', 'Tapa sin bajar el émbolo y espera 4 minutos.', 'Baja el émbolo despacio y sirve de una vez.'] },
  { foto: 'img/metodos/v60.webp', id: 'v60', nombre: 'Filtro V60', ratio: 16, molienda: 'media fina', temp: '92 a 96 °C', tiempo: '2 a 3 minutos',
    pasos: ['Moja el filtro con agua caliente y bota esa agua.', 'Echa el café y vierte el doble de su peso en agua para que florezca 30 segundos.', 'Sigue vertiendo en círculos lentos hasta completar el agua.', 'Deja que termine de bajar y sirve.'] },
  { foto: 'img/metodos/chemex.webp', id: 'chemex', nombre: 'Chemex', ratio: 16, molienda: 'media gruesa', temp: '92 a 96 °C', tiempo: '4 minutos',
    pasos: ['Moja el filtro grueso y bota esa agua.', 'Florece el café 45 segundos con un poco de agua.', 'Vierte el resto en tandas, sin llenar hasta el borde.', 'Retira el filtro y sirve.'] },
  { foto: 'img/metodos/greca.webp', id: 'greca', nombre: 'Greca (moka)', ratio: 10, molienda: 'media fina', temp: 'agua caliente en la base', tiempo: '4 a 5 minutos',
    pasos: ['Llena la base con agua caliente hasta la válvula.', 'Llena el filtro con café sin apretarlo.', 'Pon la greca a fuego medio con la tapa abierta.', 'Retírala apenas empiece a sonar y sirve.'] },
  { foto: 'img/metodos/aeropress.webp', id: 'aeropress', nombre: 'AeroPress', ratio: 14, molienda: 'media fina', temp: '85 a 92 °C', tiempo: '2 minutos',
    pasos: ['Pon el filtro mojado y el café en la AeroPress.', 'Agrega el agua y revuelve 10 segundos.', 'Espera 1 minuto y medio.', 'Presiona despacio durante unos 30 segundos.'] },
  { foto: 'img/metodos/frio.webp', id: 'frio', nombre: 'Café frío (cold brew)', ratio: 8, molienda: 'gruesa', temp: 'agua fría', tiempo: '12 a 18 horas',
    pasos: ['Mezcla el café molido grueso con agua fría en un frasco.', 'Tápalo y déjalo en la nevera de 12 a 18 horas.', 'Cuélalo con un filtro de tela o papel.', 'Sírvelo con hielo. Si queda muy fuerte, agrégale agua o leche.'] }
];
const ML_POR_TAZA = 250;
const GRAMOS_POR_CUCHARADA = 10; // cucharada sopera colmada, aproximado

/* Banner que pasa de lado en el inicio (cambia cada pocos segundos) */
const BANNERS = [
  { sobre: 'Promo camisetas', titulo: '2 por $100.000', texto: 'Una a $60.000 · tela fría premium', precio: 'Ahorra $20.000', enlace: '#personaliza', estilo: 'foto', fondo: 'img/modelos/hombre-buho-negro.webp' },
  { sobre: 'Combo Espiral', titulo: '1 kg de café + camiseta', texto: '4 bolsas de 250 g y tu Espiranimal', precio: '$119.000', enlace: '#personaliza', estilo: 'foto', fondo: 'img/modelos/mujer-buho-negro.webp' },
  { sobre: 'Tostado fresco,', titulo: 'Pedí el tuyo', texto: 'Media libra · 250 g', precio: '$25.000', foto: 'img/fotos/bolsa-250.webp', enlace: '#cafe', estilo: 'crema' },
  { sobre: 'Libra · 2 bolsas de 250 g', titulo: '$50.000', texto: 'Una para vos, otra para regalar', foto: 'img/fotos/libra-2x250.webp', enlace: '#cafe', estilo: 'moca' },
  { sobre: 'Domicilio', titulo: 'Gratis a todo Medellín', texto: 'Desde la segunda unidad', enlace: '#cafe', estilo: 'cafe', espiral: true },
  { sobre: 'Notas de sabor', titulo: 'Naranja · Chocolate · Panela', texto: '1.850 m · Lavado tradicional · Tueste medio', enlace: '#recetas', estilo: 'crema', notas: true, animal: 'grano' }
];

/* La barra de café: herramientas que se tocan en el inicio */
const BARRA = [
  { foto: 'img/metodos/molino.webp', id: 'molino', nombre: 'Molino manual', texto: 'Muele justo antes de preparar: el café recién molido guarda todos sus aromas. Grueso para prensa, medio para filtro, fino para greca.', metodo: null },
  { foto: 'img/metodos/tetera.webp', id: 'tetera', nombre: 'Tetera de cuello de ganso', texto: 'Su pico delgado deja verter el agua despacio y en círculos. Es la clave de un buen filtro V60 o Chemex.', metodo: 'v60' },
  { foto: 'img/metodos/bascula.webp', id: 'bascula', nombre: 'Báscula', texto: 'Pesar el café y el agua hace que tu taza salga igual de rica todos los días. La calculadora te dice cuánto.', metodo: 'prensa' },
  { foto: 'img/metodos/v60.webp', id: 'v60', nombre: 'Filtro V60', texto: 'Un cono con espiral por dentro que deja pasar el agua rápido: taza limpia, brillante y con notas de fruta.', metodo: 'v60' },
  { foto: 'img/metodos/prensa.webp', id: 'prensa', nombre: 'Prensa francesa', texto: 'Cuatro minutos y un émbolo. Da un café con cuerpo, ideal para el chocolate y la panela de Espiral.', metodo: 'prensa' },
  { foto: 'img/metodos/greca.webp', id: 'greca', nombre: 'Greca', texto: 'La de la casa de la abuela. Café intenso y aromático, perfecto para tomar con leche.', metodo: 'greca' }
];

/* Fotos de métodos y herramientas: Wikimedia Commons, licencias libres */
const CREDITOS_FOTOS = [
  'Camiseta base: mockupbee (Pexels, licencia libre)',
  'Molino: Jonn Leffmann (CC BY 4.0)', 'Tetera: Fumikas Sagisavas (CC0)', 'V60 y báscula: HungryHuy (CC BY 2.0)',
  'Prensa francesa: KoeppiK (CC BY-SA 4.0)', 'Greca: Edward Charles Kendall (CC BY-SA 4.0)', 'Chemex: Hay Kranen (CC BY 4.0)',
  'AeroPress: Bex Walton (CC BY 2.0)', 'Café frío: Sage Ross (CC BY-SA 3.0)'
];

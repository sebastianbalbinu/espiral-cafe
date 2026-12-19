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
  notaEnvio: 'El valor del domicilio te lo confirmamos por WhatsApp.'
};

/* Café: cada uno tiene opciones de molienda */
const MOLIENDAS = ['Molido medio (greca, filtro)', 'Molido grueso (prensa francesa)', 'Molido fino (espresso)', 'En grano'];

const CAFES = [
  {
    id: 'cafe-250',
    nombre: 'Café Espiral 250 g',
    corto: '250 g',
    detalle: 'Café de especialidad tostado fresco. Ideal para probarlo o para regalar.',
    precio: null,
    etiqueta: 'Para probar',
    bolsas: 1
  },
  {
    id: 'cafe-500',
    nombre: 'Libra Espiral · 2 bolsas de 250 g',
    corto: '500 g',
    detalle: 'Dos bolsas de 250 g: una para ti y otra para regalar.',
    precio: 50000,
    etiqueta: 'Más pedido',
    bolsas: 2
  },
  {
    id: 'cafe-5lb',
    nombre: 'Café al por mayor · 5 libras',
    corto: '5 libras',
    detalle: 'Para cafeterías, oficinas y negocios. Tostado a pedido.',
    precio: null,
    etiqueta: 'Por mayor',
    bolsas: 5
  }
];

/* Métodos y accesorios */
const ACCESORIOS = [
  { id: 'prensa', nombre: 'Prensa francesa', detalle: 'Vidrio y acero, 600 ml. La forma más fácil de un buen café.', precio: null, dibujo: 'prensa' },
  { id: 'vaso', nombre: 'Vaso Espiral', detalle: 'Vaso reutilizable con tapa, con el espiral de la marca.', precio: null, dibujo: 'vaso' },
  { id: 'gorra', nombre: 'Gorra Espiral', detalle: 'Gorra de algodón con el espiral bordado al frente.', precio: null, dibujo: 'gorra' }
];

/* Personalizador: Espiranimales (archivos en img/espiranimales) */
const ESPIRANIMALES = [
  { id: 'tigrillo', nombre: 'Tigrillo' },
  { id: 'oso', nombre: 'Oso' },
  { id: 'buho', nombre: 'Búho' },
  { id: 'pajaro', nombre: 'Pájaro' },
  { id: 'hojas-corazon', nombre: 'Hojas' },
  { id: 'grano', nombre: 'Grano' },
  { id: 'olla-espiral', nombre: 'Olla' },
  { id: 'vaso-frio', nombre: 'Vaso frío' }
];

const PRENDAS = [
  { id: 'camiseta', nombre: 'Camiseta', precio: null },
  { id: 'buso', nombre: 'Buso con capota', precio: null }
];

const COLORES_PRENDA = [
  { nombre: 'Crema', hex: '#F3E6D3' },
  { nombre: 'Blanco', hex: '#FAFAF7' },
  { nombre: 'Amarillo', hex: '#F2C84B' },
  { nombre: 'Mostaza', hex: '#C99A2E' },
  { nombre: 'Café', hex: '#5A3A2A' },
  { nombre: 'Verde oscuro', hex: '#2F4A35' },
  { nombre: 'Salvia', hex: '#8C9A7B' },
  { nombre: 'Negro', hex: '#1F1A17' }
];

const COLORES_DIBUJO = [
  { nombre: 'Automático', hex: 'auto' },
  { nombre: 'Negro', hex: '#1F1A17' },
  { nombre: 'Crema', hex: '#F7E7D2' },
  { nombre: 'Café', hex: '#5A3A2A' },
  { nombre: 'Mostaza', hex: '#C99A2E' },
  { nombre: 'Verde oscuro', hex: '#2F4A35' }
];

const TALLAS = ['S', 'M', 'L', 'XL', 'XXL'];

/* Blog: la entrada más nueva va primero */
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

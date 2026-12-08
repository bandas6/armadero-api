import { adminSettingsUpdateSchema } from '../schemas/admin-settings.schema.js';

/**
 * Carga los ajustes que mandó Vanessa (12/05/2026) de una vez: los dos WhatsApp, horario,
 * dirección, Instagram, año y las seis preguntas frecuentes. Pasa por el mismo esquema y
 * servicio que el panel, así que valida igual.
 *
 *   npm run ajustes-cliente
 *
 * No toca el anuncio, Facebook ni la plantilla de cotización.
 */
const AJUSTES = {
  whatsappNumber: '573162542637',
  whatsappSecondaryNumber: '573046475104',
  hoursWeekday: '9:30 a. m. – 5:30 p. m.',
  hoursSaturday: '8 a. m. – 3:00 p. m.',
  storeAddress: 'CALLE 10#65-06',
  instagramUrl: 'https://www.instagram.com/artemaderoo/',
  foundingYear: 2011,
  faqs: [
    {
      q: '¿Qué variedad de productos manejan actualmente?',
      a: `Contamos con una amplia variedad de productos para darle estilo, comodidad y personalidad a cada espacio de tu hogar. 🏡✨
Encuentra salas tejidas, salas rústicas, comedores, camas, camarotes, nichos, lámparas y hermosos artículos decorativos.
Escríbenos y solicita nuestro catálogo de la categoría que más te interese. ¡Será un gusto ayudarte a elegir! 💬`,
    },
    {
      q: '¿De qué materiales están elaborados sus muebles?',
      a: `Trabajamos con una selección de materiales naturales y maderas de excelente calidad para crear muebles únicos, resistentes y con acabados artesanales. 🌿✨

Materiales naturales como lo son: Yaret, mimbre, rattan y calceta de plátano, ideales para elaborar piezas con diseños auténticos y llenos de encanto.
También contamos con maderas 100 % macizas, como cedro, pino canadiense, roble, flor morado, entre otras, que aportan durabilidad, resistencia y elegancia a cada mueble.
¡Tú eliges el material! La elección depende de tus gustos, preferencias y del estilo que quieras darle a tus espacios. Nosotros nos encargamos de hacerlo realidad. 🪵🏡`,
    },
    {
      q: '¿Fabrican muebles personalizados según las medidas y necesidades de cada cliente?',
      a: `¡Sí! Fabricamos muebles a medida, adaptándonos a tus espacios, gustos y necesidades. Puedes elegir las dimensiones, los materiales y los acabados para obtener un mueble único y personalizado.
¡Cuéntanos qué tienes en mente y juntos lo hacemos realidad! 🏡✨`,
    },
    {
      q: '¿Realizan envíos a otras ciudades?',
      a: `¡Sí! 🚚. En Artemadero realizamos envíos a diferentes ciudades del país para que puedas disfrutar de nuestros productos sin importar dónde te encuentres.
Cuéntanos en qué ciudad estás y qué producto te interesa. Con gusto te brindaremos información sobre las opciones de transporte, costos y tiempos de entrega.
¡Llevamos nuestros muebles hasta la puerta de tu hogar! 🏡✨`,
    },
    {
      q: '¿Los muebles elaborados en materiales tejidos pueden estar expuestos al agua y al sol?',
      a: `¡Sí! 🌿 Nuestros muebles tejidos pueden recibir agua y sol, por lo que son una excelente opción para disfrutar en diferentes espacios.
Sin embargo, recomendamos evitar la exposición prolongada a condiciones climáticas extremas para conservar sus materiales, belleza y durabilidad por mucho más tiempo. ☀️💧
¡En Artemadero creamos muebles para acompañarte por muchos años! 🏡✨`,
    },
    {
      q: '¿Qué garantía tienen sus muebles?',
      a: `Todos nuestros muebles cuentan con garantía, respaldando la calidad de nuestros materiales y nuestro trabajo artesanal.
Muebles tejidos: 5 años de garantía.
Muebles en madera: 8 años de garantía.
Queremos que disfrutes de muebles de excelente calidad, resistencia y durabilidad, con la confianza de estar realizando una gran inversión. 💚`,
    },
  ],
};

async function run() {
  const patch = adminSettingsUpdateSchema.parse(AJUSTES);
  if (process.argv.includes('--dry-run')) {
    console.log('[ajustes-cliente] Valida bien. Longitud de cada respuesta:', patch.faqs!.map((f) => f.a.length));
    return;
  }
  // Import diferido: --dry-run valida sin .env ni base de datos.
  const { connectDb, disconnectDb } = await import('../lib/db.js');
  const { updateSettings } = await import('../services/admin-settings.service.js');
  await connectDb();
  const result = await updateSettings(patch);
  console.log('[ajustes-cliente] Guardado. WhatsApp activo:', result.effectiveWhatsapp, '| segundo:', result.whatsappSecondaryNumber);
  await disconnectDb();
}

run().then(
  () => process.exit(0),
  (err) => {
    console.error('[ajustes-cliente] Falló:', err);
    process.exit(1);
  },
);

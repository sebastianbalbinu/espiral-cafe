/* ============================================================
   SORBOS · la revista impresa, en digital
   Cada número tiene sus artículos. Para sumar un número nuevo,
   agrega otro objeto al PRINCIPIO de REVISTA_NUMEROS.
   Bloques de cada artículo:
     { p: 'párrafo' }               texto normal
     { h: 'subtítulo' }             subtítulo
     { cita: 'frase', autor: '' }   frase grande
     { verso: ['línea', ...] }      poema, una línea por renglón
     { cifras: [[número, texto], ...] }
     { receta: 'prensa' }           botón para abrir la calculadora
   ============================================================ */

const REVISTA_NUMEROS = [
  {
    numero: 'I',
    titulo: 'Sorbos · Número I',
    bajada: 'La revista cafetera de Támesis y Espiral Café, ahora para leer en el celular.',
    portada: 'img/ilustraciones/prensa.svg',
    articulos: [
      {
        id: 'editorial', seccion: 'Introducción a la editorial', titulo: 'Sorbos', pagina: 3,
        bajada: 'Un intento del café por volverse palabra.',
        bloques: [
          { p: 'Vivimos en un mundo optimizado, todo debe ser instantáneo, rentable, las máquinas cada vez nos ahorran más tiempo mientras nosotros olvidamos tareas que nuestros abuelos consideraban básicas.' },
          { p: 'Pero hay todavía un grupo de personas que silenciosamente protestan en contra de la industrialización de todo proceso, actuando en favor de la artesanía humana y el propósito que ofrece una simple tarea bien hecha: hacer café. Si el tiempo es oro, ¿cuánto vale un grano logrado con la paciencia del caficultor, del tostador y preparación del barista?' },
          { p: 'Cada preparación es un ritual, la técnica es necesaria pero la atención y el cariño son lo que convierte una buena taza en un manifiesto de humanidad, es un lenguaje que no admite atajos, o más bien, que no negocia con el tiempo, un proceso que no debe ser adulterado con afanes.' },
          { cita: 'Sorbos es un intento del café por volverse palabra.' },
          { p: 'Sorbos es un intento del café por volverse palabra, nos mueve el deseo de comprender el café no solo como bebida, sino como cultura, territorio y memoria. Queremos registrar las voces que se esconden detrás del ritual: baristas, productores, artistas, pensadores y soñadores.' }
        ]
      },
      {
        id: 'castillo', seccion: 'Café con esencia antioqueña', titulo: 'Café variedad Castillo', pagina: 4,
        bajada: 'Una de las variedades más emblemáticas y reconocidas a nivel mundial.',
        bloques: [
          { p: 'En el corazón de Colombia, donde la tierra hierve con historia y tradición, nace una de las variedades más emblemáticas y reconocidas a nivel mundial: el café Castillo. Esta joya cafetera, que lleva en su ADN la esencia antioqueña, representa mucho más que una simple bebida; es un símbolo de orgullo, trabajo y pasión por el cafecito que nos acompaña en cada momento del día.' },
          { h: 'Un poco de historia y origen' },
          { p: 'El café Castillo nació en la región de Antioquia en la década de los años 80, como respuesta a la necesidad de fortalecer la planta de café en medio de los desafíos del mercado internacional. Con un enfoque en la resistencia, productividad y calidad, los caficultores antioqueños desarrollaron esta variedad en sus fincas, apostándole a un café que pudiera soportar las altas temperaturas y las adversidades del clima, sin perder su aroma ni sabor característico.' },
          { p: 'Desde entonces, el Castillo se ha convertido en la variedad bandera de la región, contando con el respaldo de la Federación Nacional de Cafeteros, que ha impulsado su producción y reconocimiento a nivel mundial. Con su perfil robusto y balanceado, este café ha conquistado paladares exigentes en Estados Unidos, Europa y, por supuesto, dentro de Colombia.' },
          { h: 'Características y sabor' },
          { p: 'El café Castillo se distingue por su sabor fuerte, cuerpo intenso y notas tostadas que reflejan la tradición cafetera antioqueña. Es un café que expresa la perseverancia del caficultor y la riqueza de la tierra. En taza, presenta un aroma profundo, con matices a cacao, nueces y un toque tostado que invita a disfrutar lentamente cada sorbo.' },
          { p: 'Para los baristas y cafeteros, el Castillo es una variedad que permite resaltar la calidad del café colombiano en cualquier preparación, ya sea un espresso, un pour-over o un típico tinto antioqueño. Su carácter fuerte y su cuerpo consistente garantizan una experiencia sensorial única, digna de cada cafecito que se respeta en esta tierra.' },
          { h: 'La tradición antioqueña en cada grano' },
          { p: 'Hablar del café Castillo es remontarse a las raíces de Antioquia, una región que por décadas ha hecho del café su modus vivendi y su legado cultural. Desde las pequeñas fincas en las montañas hasta las grandes exportadoras, cada grano refleja el esfuerzo, la paciencia y el amor que ponen los caficultores en su labor diaria.' },
          { p: 'Este café no solo es una fuente de ingreso, sino un símbolo de identidad y orgullo para los antioqueños. La tradición de compartir una taza de café después de la jornada, la calidez en la conversa y la hospitalidad que caracteriza a esta tierra, encuentran en el Castillo un aliado para mantener viva esa esencia.' },
          { p: 'En conclusión, el café Castillo no es solo una variedad de café; es una historia contada en cada sorbo, un legado que pasa de generación en generación en Antioquia. Para los cafeteros, baristas y amantes del buen café, representa la entrega y la tradición que hacen del café colombiano uno de los mejores del mundo. Y así, en cada taza, seguimos celebrando la riqueza de nuestra tierra y la pasión que pone cada caficultor en su labor diaria.' }
        ]
      },
      {
        id: 'mejor-del-mundo', seccion: 'Artículo de opinión', titulo: '¿Es el café de Colombia el mejor del mundo?', pagina: 6,
        bajada: '(o si alguna vez lo tuvimos)',
        bloques: [
          { p: 'Un día cualquiera, después de la séptima taza, mis poderes —llamémoslos ansiedad, aunque suene mejor "poderes"— hicieron que preparara la octava: una V60 perfectamente equilibrada. Ese día tenía el espresso calibrado con la misma precisión con la que había calibrado mi sistema nervioso, a punta de valeriana y café, que es una manera elegante de decir que estaba sosteniendo dos fuerzas opuestas con una sola mano.' },
          { p: 'Saqué un geisha de Jorge Mario y lo preparé como esas tantas veces en que uno se hace un café para sí mismo y, justo en ese instante, llega el verdadero dueño de la taza: un cliente antojado que no sabe que acaba de heredar mi obra maestra.' },
          { p: 'Se la serví. Y mientras la veía alejarse en manos ajenas pensé, con esa vanidad tan propia de quien no ha dormido bien: si tuviera que competir en ese momento contra todas las personas del mundo que están tomando café, tendría uno de los mejores puestos. Fue una idea absurda y, como todas las ideas absurdas que valen la pena, me hizo investigar. Porque una cosa es la vanidad de un barista trasnochado y otra muy distinta es lo que un país entero lleva repitiendo durante décadas: que el café de Colombia es el mejor del mundo. La pregunta, hecha en serio, empieza a picar. ¿Todavía es cierto? ¿Alguna vez lo fue?' },
          { h: 'Una marca que se volvió patria' },
          { p: 'La respuesta corta es que esa frase tiene autor, y ese autor no es un jurado internacional ni un consenso silencioso de paladares: es la Federación Nacional de Cafeteros. La misma Federación lo admite sin rodeos en sus propios canales: el título de "mejor del mundo" es, ante todo, el resultado de una exitosa labor de promoción y mercadeo. En 1960 nació Juan Valdez, con su mula Conchita, y con él nació también la idea de que un país entero podía caber en un personaje de sombrero y poncho sosteniendo un grano.' },
          { p: 'No es un engaño. Es publicidad que funcionó tan bien que se volvió identidad. Pocas naciones han logrado que su principal producto de exportación se convierta en relato fundacional, en orgullo de sobremesa, en la primera frase que le enseñamos a un extranjero sobre quiénes somos. El café dejó de ser solo un cultivo: se volvió biografía colectiva, algo que se hereda sin que nadie firme papeles. Y ahí está la primera verdad incómoda del asunto: la calidad del café colombiano es real, pero el superlativo —"el mejor"— nació en una oficina de mercadeo antes de nacer en una taza.' },
          { h: 'Lo que sí está pasando, y es bueno' },
          { p: 'Ahora bien: que la frase tenga origen publicitario no la vuelve falsa. Y aquí es donde el reportaje se pone optimista, porque hay evidencia concreta de que el café que sale de Colombia —y cada vez más, el que se queda dentro de Colombia— viene mejorando de verdad.' },
          { p: 'Del lado de la exportación, el país ha construido algo que pocos productores tienen: un centro de investigación propio, Cenicafé, dedicado exclusivamente a mejorar variedades, procesos y trazabilidad. No es casualidad que cafés de Huila, Nariño y Antioquia sigan siendo premiados en catas internacionales, donde jueces destacan aroma, sabor y procesos de cultivo sostenibles.' },
          { p: 'Pero lo más interesante está pasando puertas adentro. El consumo interno de café especial crece a un ritmo que no se veía antes, y ya no hace falta viajar para probarlo: en 2026, dos cafeterías colombianas —Tropicalia Coffee en Bogotá y Caferatto en Manizales— entraron al listado de las cien mejores cafeterías del mundo. Colombia dejó de ser solo el país que exporta el mejor grano y empezó a ser, también, un lugar donde se prepara bien. Esa es una noticia distinta, y quizás más honesta: la calidad ya no depende únicamente de lo que se va en costales, sino de lo que se sirve en la propia mesa.' },
          { h: 'Trazabilidad, no trofeo' },
          { p: 'Aun así, conviene ser precisos con las palabras. Cuando Cup of Excellence —la competencia de catación más rigurosa que existe, con jurados nacionales e internacionales catando un mismo café más de cien veces— premia un lote colombiano, no está firmando un veredicto sobre "el mejor café del mundo". Está certificando que ese lote específico, cultivado a esa altura, fermentado ese número de horas, tostado por esa persona, alcanzó un puntaje excepcional ese año. La excelencia en café no es una corona; es una fotografía.' },
          { cita: 'La excelencia en café no es una corona; es una fotografía.' },
          { p: 'Lo que Colombia sí puede reclamar con evidencia, sin necesidad de superlativos, es consistencia. Institucionalidad. Un sistema —FNC, Cenicafé, más de 500.000 familias cafeteras— capaz de sostener calidad año tras año, cosecha tras cosecha, algo que muy pocos países productores logran igualar. Eso no es lo mismo que ser "el mejor absoluto". Es, quizás, algo más valioso: ser confiable. En un oficio donde el clima, la tierra y la paciencia deciden tanto, la consistencia es su propia forma de excelencia.' },
          { p: 'Así que no, el café de Colombia probablemente no sea "el mejor del mundo" en el sentido en que se grita esa frase en un aeropuerto. Es, más bien, uno de los pocos que ha aprendido a no depender de la suerte para ser bueno. Y en un cultivo que le debe tanto al azar del clima y tan poco a las certezas, eso ya es un logro que no necesita eslogan.' }
        ],
        fuentes: 'Fuentes consultadas: Federación Nacional de Cafeteros (Seccional Quindío); Flavors of Bogotá; La República — Germán Bahamón, gerente FNC (2026); Portafolio — ranking The World\'s 100 Best Coffee Shops 2026; Cup of Excellence — metodología de competencia.'
      },
      {
        id: 'virgen-de-oro', seccion: 'Finca La Cumbre, Támesis', titulo: 'La Virgen de Oro', pagina: 9,
        bajada: 'Café de especialidad, 282 especies de aves y un sueño de escuela regenerativa.',
        bloques: [
          { p: 'En la hermosa vereda La Virgen, en el corregimiento de Palermo, Támesis, Antioquia, se encuentra la Finca La Cumbre, un referente en la producción de café de especialidad. Allí, el señor Jorge Mario Correa, reconocido por su pasión, compromiso y visión sostenible, cultiva y promueve un café que ha conquistado los paladares más exigentes.' },
          { p: 'El café La Virgen de Oro ha recibido reconocimientos nacionales e internacionales por su calidad excepcional y su enfoque en la sostenibilidad. Entre sus logros más destacados se encuentra haber ganado el concurso "Antójate de Antioquia", un galardón que premia la innovación y la excelencia de los emprendimientos regionales.' },
          { p: 'Además de ser un destacado productor, es un verdadero protector de la biodiversidad y un pionero en prácticas de agroecología. Desde hace más de 30 años, se realizan estudios de ornitología en su finca, identificando aproximadamente 282 especies de aves, algunas endémicas y otras migratorias, en especial una, la Dacnis turquesa, hoy reconocida oficialmente como el ave insignia del municipio de Támesis. Esta dedicación a la conservación refleja su profundo compromiso con la preservación del ecosistema y la sostenibilidad ambiental.' },
          { cita: 'Se han registrado aproximadamente 282 especies de aves en los estudios de ornitología en la finca de Jorge Mario Correa.' },
          { p: 'Su enfoque agrorregenerativo ha sido clave para fortalecer los suelos, mejorar la calidad de los cultivos y mantener la armonía con el entorno natural. En su finca se cultivan alrededor de 20 variedades de café, demostrando su espíritu innovador y su búsqueda constante por la excelencia.' },
          { p: 'Jorge Mario sueña con fundar una escuela de caficultura y agricultura regenerativa, donde las nuevas generaciones de productores aprendan la importancia del cuidado del medio ambiente, la investigación y la calidad. Con convicción, afirma que "el café es el futuro de Colombia", y motiva a los jóvenes y pequeños caficultores a seguir un camino basado en la pasión, el conocimiento y la sostenibilidad.' },
          { p: 'Su trayectoria, avalada por premios y reconocimientos en el sector cafetero, demuestra que la unión entre ciencia, pasión y respeto por la naturaleza puede transformar la manera en que se produce café en Colombia. La historia de Jorge Mario Correa es un ejemplo inspirador de liderazgo rural, innovación y amor por la tierra.' }
        ]
      },
      {
        id: 'prensa-francesa-revista', seccion: 'Método y receta', titulo: 'Prensa francesa', pagina: 11,
        bajada: 'Revela siempre la textura natural del grano, y su cuerpo real.',
        bloques: [
          { p: 'La prensa francesa es un método expresivo y sencillo para preparar café: revela siempre la textura natural del grano, y su cuerpo real.' },
          { h: 'Molienda adecuada' },
          { p: 'La clave es la molienda gruesa, demasiado fina resulta en café amargo y turbio, demasiado gruesa y no extraerá los sabores reales, sabor plano. Buscamos una textura parecida a la sal marina, el punto ideal para que se liberen los aromas sin saturarse.' },
          { h: 'Relación café-agua' },
          { p: 'La proporción estándar y nuestra recomendación es 1:15, es decir: 20 g de café por 300 ml de agua, o 30 g por 500 ml, aunque la prensa es generosa con las personalizaciones y puede adaptarse según la tostión.' },
          { h: 'Receta cold brew' },
          { p: 'Aunque no es el método más tradicional, se puede obtener una bebida suave, dulce y de acidez baja, en una proporción más concentrada: 1:10.' },
          { p: 'Añade café a la prensa, agua fría o al clima, mezcla con una cuchara para humedecer todo el café, luego tapa sin bajar el émbolo y reposa entre 8-16 horas en la nevera, finalmente baja el émbolo con suavidad y disfruta, se toma mejor frío y con una rodaja de naranja.' },
          { receta: 'prensa' }
        ]
      },
      {
        id: 'espiral-cafe', seccion: 'Laboratorio de café', titulo: 'Espiral Café', pagina: 12,
        bajada: 'Un laboratorio de barismo rodante en el parque de Támesis.',
        bloques: [
          { p: 'Espiral Café es un laboratorio de barismo rodante ubicado en el parque de Támesis. El enfoque es simple: seleccionamos café regional de especialidad y lo preparamos con respeto para que se sienta en taza el carácter real del grano.' },
          { p: 'La movilidad es parte de nuestra identidad, el café llega a la gente en su propio ritmo: caminantes, trabajadores, viajeros… Ese movimiento refleja lo que buscamos en la extracción, adaptación y amor por el cambio, por la evolución del café como bebida y como cultura.' },
          { p: 'Nuestro compromiso con el público es servir café honesto, buscamos que el cliente comprenda el trabajo detrás de la taza, que se empape del cariño que lleva el café desde la finca hasta su vaso. Cada servicio es un ajuste, nuestra espiral gira y cada ensayo es una oportunidad de perfeccionar lo que amamos hacer: café.' },
          { h: '¿Espirales en su café?' },
          { p: 'Hay algo hipnótico en ver girar el café en una taza recién servida. Ese pequeño remolino no es casualidad: es una forma que el diseño natural repite con obsesión. Desde las galaxias hasta los caracoles y el ADN, todo parece moverse en círculos que nunca cierran.' },
          { p: 'Espiral Café nació de esa intuición. Volvemos a los mismos lugares, pero siempre un poco distintos, un poco más despiertos. El flujo del agua sobre la cama del café traza una danza, una búsqueda de equilibrio natural entre presión, temperatura y tiempo.' },
          { p: 'El café, al caer, no se precipita sin orden; obedece fuerzas invisibles que lo conducen a girar. Es física y diseño: el movimiento espiral favorece la extracción uniforme, permite que el sabor se despliegue como una historia bien contada: comienza en el centro y se abre.' },
          { cita: 'En cada giro, aunque parezca el mismo, hay un cambio.' },
          { p: 'Y si uno se detiene lo suficiente, entiende que la espiral está también en nosotros: en la respiración, en los pensamientos que vuelven con otras formas, en la rutina que parece repetirse pero siempre enseña algo nuevo. Preparar café es rendirse ante ese patrón. Es aceptar que nada se repite igual y que en cada giro, aunque parezca el mismo, hay un cambio.' }
        ]
      },
      {
        id: 'cacheticolorada', seccion: 'Poema', titulo: 'La mamá más cacheticolorada', pagina: 14, autor: 'Erika Vargas',
        bloques: [
          { verso: [
            'Flor la mamá más cacheticolorada',
            'Vivía en Tuvalú',
            'y andaba de falda',
            'Tomaba vino y a las 10 de la noche bailaba.',
            'Con el rabillo del ojo, veían sus hijos su blusa desabotonada',
            'y ella, borracha, se burlaba.',
            '',
            'Al otro día, Manuel el barista, le servía café y su beso esperaba,',
            'Pero Flor, siempre tan engreída, se burlaba.',
            'No había nada para nadie,',
            'sólo para Flor, la mamá más cacheticolorada.',
            '',
            'Un día se hizo vieja Flor,',
            'y Manuel ya no servía café ni su beso esperaba.',
            'Y se quedó sola y murió sola Flor,',
            'la mamá más cacheticolorada'
          ] }
        ]
      },
      {
        id: 'cafe-libar', seccion: 'Historia de la marca', titulo: 'Café Libar', pagina: 15, autor: 'Jhon Fredy Ospina',
        bajada: 'Significado de Libar e historia detrás de la marca.',
        bloques: [
          { p: 'La palabra "Libar" en el diccionario significa el acto de beber lentamente o en pequeñas cantidades, generalmente líquidos como el vino o el café, disfrutando de cada sorbo. A lo largo de la historia, "libar" ha sido asociado con el arte de saborear y valorar los pequeños momentos, haciendo una pausa para apreciar lo que nos nutre y reconforta.' },
          { h: 'Homenaje a Jaime Libardo' },
          { p: 'Café Libar es mucho más que una marca de café; es un homenaje a Jaime Libardo, hermano mayor y querido amigo, quien fue un ejemplo de pasión y solidaridad. Su vida fue marcada por su amor al café y su compromiso con ayudar a los demás. Fallecido tras luchar valientemente contra el cáncer, Jaime dejó un legado de esperanza y generosidad que esta marca busca honrar en cada taza.' },
          { h: 'Compromiso con la naturaleza' },
          { p: 'Café Libar se enorgullece de ser una marca amigable con las aves y el medio ambiente. Nos esforzamos por promover prácticas sostenibles que protejan la biodiversidad y el ecosistema, asegurando que cada sorbo contribuya a un mundo más justo y respetuoso con nuestro planeta.' },
          { p: 'Participamos cada año del censo navideño de aves, así como de los Global Big Day, del inventario del loro orejiamarillo y un monitoreo constante de las aves locales y migratorias, así como de los árboles de los cuales ellas se alimentan y que son especies nativas, que deben ser protegidas y conservadas por ser precursores del bosque y también generar oxígeno. En Café Libar estamos trabajando en una propuesta agroecoturística sostenible, visítanos en Támesis, estaremos encantados de atenderte.' }
        ]
      },
      {
        id: 'aves-y-cafe', seccion: 'Biodiversidad', titulo: 'Las aves y el café', pagina: 17, autor: 'Luis Olarte',
        bajada: 'La historia real de cómo aves y café colombiano han crecido juntos.',
        bloques: [
          { p: 'Amaneció en una finca cafetera en las montañas de Colombia. El currucutú despidió la noche y las guacharacas saludaron el día. En el corredor huele a cafecito, la bruma abraza el cafetal y el turpial llena el valle con su canto. Se oye el sirirí y también el cucarachero. No es solo un paisaje bonito: es la historia real de cómo aves y café colombiano han crecido juntos, creando uno de los ecosistemas más ricos del planeta.' },
          { p: 'Colombia es famosa no solo por su café excepcional, sino por su biodiversidad. Entre montañas nubladas y cafetales brillantes existe una relación vital: aves y café. Este vínculo, lejos de ser anecdótico, sostiene la ecología y la economía rural.' },
          { p: 'Con casi dos mil especies registradas, Colombia es el país con más aves del mundo. En las zonas cafeteras hay más de 500 especies entre cafetales y bosques. En esos montes el carpintero y los tucanes buscan árboles viejos, las mirlas cantan, los azulejos cruzan como pedradas azules. En los jardines, colibríes y rumbitos parecen esmeraldas vivas.' },
          { p: 'Las aves cumplen funciones esenciales: controlan plagas al comerse los insectos que afectarían la frijolera o el cafetal; los frugívoros dispersan semillas que regeneran el bosque; gavilanes y lechuzas cazan culebras y ratones; los gallinazos limpian; el barranquero, con su corona azul, devora cucarrones, lagartijas o culebras que encuentre en el cafetal.' },
          { p: 'Más de setenta especies migratorias usan los cafetales como refugio. Huyen del invierno boreal, esperan la primavera y vuelven al norte a criar. En septiembre aparece el degollado, la piranga roja y las reinitas que esculcan entre ramas. En abril regresan al norte, y luego retornan a estos bosques tropicales en su viaje eterno.' },
          { cita: 'Proteger los pájaros no es romanticismo, es estrategia.', autor: 'Luis Olarte, cofundador de la SAO' },
          { p: 'Cuando se cuidan las aguas, se conservan las matas de monte o el café crece bajo sombra nativa, ocurre una cadena de beneficios. Un cafetal con aves es un símbolo de salud: suelos vivos, agua bien cuidada y agricultura respetuosa. Proteger los pájaros no es romanticismo, es estrategia: cuidar la naturaleza es buen negocio para los caficultores.' }
        ]
      },
      {
        id: 'segunda-taza', seccion: 'Segunda taza', titulo: '¿Tiene Colombia todavía el mejor café del mundo?', pagina: 19,
        bajada: 'Quién gana las subastas, quién encabeza las listas y qué café sirvió el campeón del mundo.',
        bloques: [
          { p: 'Hay una pregunta que todo colombiano se ha hecho alguna vez, casi siempre lejos de casa y casi siempre frente a un café malo: ¿y no que el nuestro era el mejor del mundo? La hacemos con el orgullo herido de quien defiende a la familia, aunque en el fondo sepa que la familia también tiene lo suyo. Así que, antes de contestar, hice lo que haría cualquier barista desconfiado: dejé de opinar y me puse a catar los hechos.' },
          { h: 'El café más caro no es nuestro' },
          { p: 'En agosto de 2025, un geisha lavado de la Hacienda La Esmeralda, en Boquete, Panamá, se vendió en la subasta Best of Panama a 30.204 dólares el kilo. Sacó 98 puntos sobre 100. Si el mejor café del mundo fuera el más caro, la corona estaría en una montaña panameña y no en el Eje Cafetero.' },
          { p: 'Y hay más vecinos en la mesa. Etiopía, la tierra donde el café nació silvestre, sigue siendo el origen que más hace suspirar a los catadores. De allá salió, de hecho, la variedad geisha que después se hizo famosa en Panamá. Tener a la madre y a la estrella del café viviendo en otros países es una lección de humildad para cualquier patria cafetera.' },
          { h: 'Lo que dice la lista' },
          { p: 'Pero la humildad no es lo mismo que la derrota. Cada año, Coffee Review, una de las guías de catación más leídas del mundo, publica sus 50 mejores cafés. En la lista de 2025, el número uno fue un geisha colombiano, el Flor Blanca, con 98 puntos. Y no llegó solo: Colombia puso nueve cafés entre los cincuenta, más que ningún otro país. Etiopía puso cinco. Panamá, cuatro.' },
          { cifras: [['US$30.204', 'por kilo se pagó un geisha de Panamá en 2025, el récord mundial.'], ['9 de 50', 'cafés colombianos en el Top 50 de Coffee Review 2025.'], ['US$420', 'por libra se vendió un Castillo natural de Caldas en 2026.']] },
          { h: 'El Castillo que nadie esperaba' },
          { p: 'Lo más bonito de esta historia, sin embargo, no lleva nombre de variedad exótica. En octubre de 2026, durante Cafés de Colombia Expo, un café natural de Olmes García, de Caldas, se vendió a 420 dólares la libra. En la misma feria, el café lavado de María Nilsa Garzón, de Rosas, Cauca, llegó a 400. ¿La variedad de los dos? Castillo. Sí, la misma que durante años se miró por encima del hombro por haber nacido para resistir la roya y no para ganar concursos. Resulta que, bien cuidado, bien fermentado y bien secado, el café de batalla también sabe a gloria.' },
          { p: 'Mientras eso pasaba en las subastas, el campo hacía su parte: en el año cafetero 2024-2025 el país cosechó 14,8 millones de sacos, la mejor cosecha en 33 años, según la Federación. Cantidad y calidad, por una vez, en la misma frase.' },
          { h: 'En la taza del campeón' },
          { p: 'En octubre de 2025, el australiano Jack Simpson se coronó campeón mundial de barismo en Milán. Su espresso ganador fue un geisha panameño de Finca Deborah. Pero en su rutina también hubo un café natural colombiano, de Jonathan Gasca, de Finca Zarza. Es la fotografía exacta de dónde estamos: no siempre en el centro del plato, pero casi nunca fuera de la mesa.' },
          { h: 'Entonces, ¿sí o no?' },
          { p: 'La respuesta honesta es que el mejor café del mundo no es un país. Es un lote, una finca, una persona: una cosecha concreta, en una ladera concreta, cuidada por alguien que no durmió para que el grano llegara a tiempo al secadero. Esa corona cambia de cabeza cada año, y hoy se la reparten Panamá, Etiopía y Colombia.' },
          { p: 'Lo que Colombia sí tiene es algo que ningún precio récord compra: abundancia de cafés que pueden pelear arriba. De Nariño a Caldas, del Huila al Cauca, cada vez más fincas se atreven a jugar en la liga de los mejores, y la lista de 2025 dice que lo están logrando.' },
          { cita: 'No tenemos el mejor café del mundo. Tenemos muchos de los mejores.' },
          { p: 'Así que no, no tenemos el mejor café del mundo. Tenemos muchos de los mejores. Y para quien sirve café todos los días detrás de una barra, esa es una promesa que se cumple taza a taza.' }
        ],
        fuentes: 'Fuentes consultadas: Global Coffee Report, subasta Best of Panama (agosto de 2025); Coffee Review, Top 50 Coffees of 2025; La República y Forbes Colombia, subastas de Cafés de Colombia Expo (octubre de 2026); El País y Federación Nacional de Cafeteros, balance del año cafetero 2024-2025; Daily Coffee News y BeanScene, Campeonato Mundial de Barismo (octubre de 2025).'
      }
    ]
  }
];

/* Logo de Sorbos (el mismo de la revista). claro = para fondos oscuros, oscuro = para fondos claros. */
const SORBOS_LOGO = { claro: 'img/sorbos/logo-claro.png', oscuro: 'img/sorbos/logo-oscuro.png' };

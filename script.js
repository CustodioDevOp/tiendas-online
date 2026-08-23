const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('#main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#current-year').textContent = new Date().getFullYear();

const imageBase = 'https://images.unsplash.com/';
const styleCatalog = [
  ['Minimalismo blanco', 'minimalista', 'landing pages', 'Espacios blancos, tipografía precisa y una lectura sin distracciones.', 'Hero directo, bloques amplios, prueba social y CTA visible.', 'Ideal para explicar una oferta con claridad y convertir visitas en contactos.', 'photo-1497215842964-222b430dc094'],
  ['Minimalismo cálido', 'minimalista', 'webs para marcas', 'Neutros suaves, fotografía humana y detalles que transmiten confianza.', 'Paleta cálida, galería de producto, historia de marca y testimonios.', 'Funciona cuando la marca quiere verse cercana, serena y profesional.', 'photo-1497366754035-f200968a6e72'],
  ['Grid suizo', 'minimalista', 'landing pages', 'Retícula ordenada, números grandes y jerarquía visual muy funcional.', 'Sistema modular, beneficios comparables y navegación rápida.', 'Ayuda a organizar mucho contenido sin que la página se sienta pesada.', 'photo-1497366811353-6870744d04b2'],
  ['Monocromo elegante', 'minimalista', 'webs para marcas', 'Una sola escala de color para que el contenido y las imágenes lideren.', 'Dirección fotográfica, tipografía editorial y catálogo de servicios.', 'Refuerza marcas premium que buscan una presencia sobria y memorable.', 'photo-1497366216548-37526070297c'],
  ['Japandi digital', 'minimalista', 'webs para marcas', 'Calma, materiales naturales y una composición que deja respirar cada sección.', 'Texturas sutiles, bloques de confianza, agenda y preguntas frecuentes.', 'Es una buena opción para bienestar, arquitectura, hogar y servicios boutique.', 'photo-1494438639946-1ebd1d20bf85'],
  ['Tipográfico', 'minimalista', 'landing pages', 'La fuerza está en las palabras: titulares grandes, ritmo y mensajes precisos.', 'Headline potente, beneficios, casos breves y llamadas a la acción.', 'Conviene cuando la propuesta de valor es clara y el texto debe vender.', 'photo-1455390582262-044cdead277a'],
  ['Tech limpio', 'minimalista', 'landing pages', 'Interfaz clara con sensación digital, rápida y orientada a producto.', 'Demostración de producto, funciones, métricas y registro.', 'Presenta software o herramientas sin sacrificar confianza ni facilidad de uso.', 'photo-1518770660439-4636190af475'],
  ['Aire editorial', 'minimalista', 'webs para marcas', 'Mucho espacio, imágenes grandes y una lectura pausada pero contemporánea.', 'Portada visual, manifiesto, selección de proyectos y contacto.', 'Da protagonismo a una marca personal, creativa o de consultoría.', 'photo-1497366754035-f200968a6e72'],
  ['Brutalismo suave', 'minimalista', 'mejoras y soporte', 'Formas directas y contraste fuerte, equilibrados con una navegación sencilla.', 'Bloques de color, botones sólidos, reorganización de contenido y accesibilidad.', 'Moderniza una web antigua sin perder una experiencia práctica.', 'photo-1558655146-9f40138edfeb'],
  ['Minimalismo móvil', 'minimalista', 'landing pages', 'Pensado primero para pantallas pequeñas, con acciones siempre al alcance.', 'Secciones cortas, botones táctiles, formulario breve y carga optimizada.', 'Ideal si la mayoría de tus clientes llega desde Instagram o WhatsApp.', 'photo-1512941937669-90a1b58e7e9c'],
  ['Marfil y tinta', 'minimalista', 'webs para marcas', 'Contraste clásico y una paleta atemporal para comunicar experiencia.', 'Sistema visual, servicios, equipo y contenido de autoridad.', 'Construye una percepción sólida para firmas, estudios y profesionales.', 'photo-1497366412874-3415097a27e7'],
  ['Producto silencioso', 'minimalista', 'landing pages', 'El producto ocupa el centro con una interfaz limpia y sin adornos innecesarios.', 'Galería, especificaciones, beneficios, preguntas frecuentes y compra.', 'Deja que el objeto o servicio hable por sí mismo y facilita la decisión.', 'photo-1495474472287-4d71bcdd2085'],
  ['Luz natural', 'minimalista', 'webs para marcas', 'Fotografía luminosa, colores honestos y una atmósfera fácil de recordar.', 'Galería, valores, proceso, reseñas y contacto directo.', 'Conecta especialmente bien con gastronomía, wellness y negocios locales.', 'photo-1517248135467-4c7edcad34c4'],
  ['Editorial cálido', 'editorial', 'webs para marcas', 'Texturas, tipografía con carácter y una historia que se siente cercana.', 'Hero narrativo, manifiesto, proyectos destacados y formulario de contacto.', 'Cuenta una historia de marca sin perder una estructura clara para vender.', 'photo-1523726491678-bf852e717f6a'],
  ['Revista contemporánea', 'editorial', 'webs para marcas', 'Titulares expresivos, columnas y un ritmo inspirado en publicaciones impresas.', 'Índice visual, artículos, autores, categorías y newsletter.', 'Perfecto para medios, cultura, educación y proyectos con mucho contenido.', 'photo-1504711434969-e33886168f5c'],
  ['Portafolio de autor', 'editorial', 'webs para marcas', 'La personalidad del creador aparece en cada decisión visual.', 'Presentación, selección de obra, servicios, biografía y disponibilidad.', 'Ayuda a que fotógrafos, diseñadores y artistas sean reconocibles.', 'photo-1542744173-8e7e53415bb0'],
  ['Lujo discreto', 'editorial', 'webs para marcas', 'Detalles finos, serifas elegantes y una experiencia que transmite exclusividad.', 'Catálogo visual, historia, materiales, reservas y atención personalizada.', 'Eleva productos y servicios de alta gama sin caer en exceso decorativo.', 'photo-1556742049-0cfed4f6a45d'],
  ['Artesanal', 'editorial', 'webs para marcas', 'Colores de taller, imperfecciones cuidadas y una sensación hecha a mano.', 'Historia del proceso, catálogo, materiales, pedidos y preguntas frecuentes.', 'Genera confianza para productos artesanales, gastronomía y oficios.', 'photo-1452860606245-08befc0ff44b'],
  ['Cultural', 'editorial', 'webs para marcas', 'Una composición reflexiva para proyectos con voz, contexto y propósito.', 'Programa, exposiciones, participantes, agenda y prensa.', 'Ordena proyectos culturales complejos y les da una presencia con criterio.', 'photo-1531058020387-3be344556be6'],
  ['Manifiesto', 'editorial', 'landing pages', 'Una idea fuerte al frente, apoyada por una narrativa que invita a tomar posición.', 'Titular manifiesto, razones, prueba, beneficios y CTA final.', 'Convierte una visión o lanzamiento en una página difícil de ignorar.', 'photo-1516321318423-f06f85e504b3'],
  ['Editorial gastronómico', 'editorial', 'webs para marcas', 'Fotografía apetitosa, cartas legibles y una experiencia que abre el apetito.', 'Menú, reservas, ubicación, historia y galería del espacio.', 'Reduce fricción para restaurantes, cafés y proyectos culinarios.', 'photo-1515003197210-e0cd71810b5f'],
  ['Wellness sereno', 'editorial', 'webs para marcas', 'Ritmo suave, imágenes humanas y mensajes que invitan a sentirse mejor.', 'Servicios, profesionales, horarios, reservas y testimonios.', 'Comunica cuidado y profesionalismo en salud, fitness y bienestar.', 'photo-1540555700478-4be289fbecef'],
  ['Narrativa de viaje', 'editorial', 'webs para marcas', 'La fotografía guía el recorrido y cada sección descubre un nuevo lugar.', 'Destinos, experiencias, itinerarios, reservas y recomendaciones.', 'Vende experiencias con emoción sin dejar de informar lo necesario.', 'photo-1500534623283-312aade485b7'],
  ['Archivo moderno', 'editorial', 'mejoras y soporte', 'Rescata contenido existente y lo convierte en una biblioteca fácil de navegar.', 'Taxonomía, buscador, categorías, actualización visual y responsive.', 'Ideal para renovar una web con años de contenido sin empezar desde cero.', 'photo-1456324504439-367cee3b3c32'],
  ['Moda de temporada', 'editorial', 'webs para marcas', 'Imagen, ritmo y composición pensados como una campaña que cambia.', 'Lookbook, colección, tallas, tienda y registro de novedades.', 'Permite lanzar colecciones con impacto y mantener el catálogo ordenado.', 'photo-1483985988355-763728e1935b'],
  ['Editorial botánico', 'editorial', 'webs para marcas', 'Paleta orgánica, formas suaves y una conexión visual con lo natural.', 'Catálogo, ingredientes, origen, consejos y contacto.', 'Funciona para cosmética, plantas, alimentos y marcas sostenibles.', 'photo-1497250681960-ef046c08a56e'],
  ['Atrevido y enérgico', 'atrevido', 'landing pages', 'Color, movimiento y decisiones visuales que no pasan desapercibidas.', 'Hero explosivo, beneficios en contraste, animaciones y CTA fuerte.', 'Atrae atención en lanzamientos, eventos y productos con actitud.', 'photo-1513364776144-60967b0f800f'],
  ['Neón nocturno', 'atrevido', 'landing pages', 'Fondos oscuros, luces intensas y una energía digital de alto impacto.', 'Efectos de luz, cuenta regresiva, agenda y registro.', 'Crea expectativa para eventos, música, gaming y lanzamientos.', 'photo-1519608487953-e999c86e7455'],
  ['Pop gráfico', 'atrevido', 'webs para marcas', 'Color por bloques, formas juguetonas y una voz visual muy reconocible.', 'Sistema de color, productos, promociones y comunidad.', 'Hace que marcas jóvenes y productos creativos sean fáciles de recordar.', 'photo-1549490349-8643362247b5'],
  ['Collage digital', 'atrevido', 'webs para marcas', 'Capas, recortes y composiciones inesperadas que parecen hechas a mano.', 'Portada collage, servicios, casos y módulos de contenido flexible.', 'Diferencia a estudios, artistas y negocios que rechazan lo convencional.', 'photo-1513364776144-60967b0f800f'],
  ['Deportivo', 'atrevido', 'landing pages', 'Tipografía compacta, diagonales y una sensación constante de movimiento.', 'Resultados, planes, horarios, equipo y registro.', 'Comunica energía y acción para gimnasios, atletas y eventos deportivos.', 'photo-1534438327276-14e5300c3a48'],
  ['Comida callejera', 'atrevido', 'webs para marcas', 'Colores intensos, fotos cercanas y un tono directo que abre el apetito.', 'Menú visual, pedidos, ubicaciones, promociones y redes sociales.', 'Lleva el carácter de un negocio local a una experiencia fácil de usar.', 'photo-1555396273-367ea4eb4db5'],
  ['Retro futurista', 'atrevido', 'landing pages', 'Referencias vintage mezcladas con tecnología y una paleta inesperada.', 'Historia de campaña, producto, comparativa y CTA de lanzamiento.', 'Da personalidad a productos digitales, entretenimiento y cultura pop.', 'photo-1518709268805-4e9042af9f23'],
  ['Experimental', 'atrevido', 'webs para marcas', 'La navegación se vuelve parte de la obra con transiciones y composiciones libres.', 'Interacciones guiadas, piezas destacadas, créditos y contacto.', 'Es una vitrina potente para portfolios que necesitan demostrar capacidad.', 'photo-1550745165-9bc0b252726f'],
  ['Acid color', 'atrevido', 'landing pages', 'Verdes, rosas y amarillos eléctricos para una presencia imposible de confundir.', 'Paleta de campaña, tarjetas de oferta, testimonios y conversión.', 'Funciona cuando la marca compite por atención y necesita una firma visual fuerte.', 'photo-1518005020951-eccb494ad742'],
  ['Editorial punk', 'atrevido', 'webs para marcas', 'Tipografía cruda, contraste y una narrativa que habla sin suavizarse.', 'Manifiesto, productos, comunidad, agenda y canales sociales.', 'Le da voz a marcas musicales, moda independiente y proyectos culturales.', 'photo-1524368535928-5b5e00ddc76b'],
  ['Futuro humano', 'atrevido', 'landing pages', 'Tecnología expresiva combinada con mensajes claros y rostros reales.', 'Demo, casos de uso, equipo, métricas y solicitud de reunión.', 'Presenta innovación sin hacer que el negocio parezca frío o distante.', 'photo-1535378917042-10a22c95931a'],
  ['Tropical moderno', 'atrevido', 'webs para marcas', 'Color, fotografía luminosa y una personalidad optimista que invita a participar.', 'Servicios, ubicación, galería, reservas y promociones.', 'Ideal para hospitalidad, turismo y marcas con una energía caribeña.', 'photo-1507525428034-b723cf961d3e'],
  ['Data en movimiento', 'atrevido', 'mejoras y soporte', 'Convierte números y contenido denso en una interfaz rápida de leer.', 'Paneles, gráficas, filtros, tablas responsive y optimización.', 'Mejora productos existentes cuando el usuario necesita decidir rápido.', 'photo-1551288049-bebda4e38f71'],
  ['Cobalto directo', 'atrevido', 'landing pages', 'Un color protagonista, mensajes grandes y una ruta de conversión sin rodeos.', 'Oferta principal, comparativa, garantías, preguntas y CTA.', 'Ayuda a campañas comerciales que necesitan resultados medibles.', 'photo-1557682250-33bd709cbe85'],
  ['Soporte evolutivo', 'minimalista', 'mejoras y soporte', 'Una base tranquila para actualizar contenido, corregir detalles y crecer.', 'Auditoría, mejoras visuales, rendimiento, accesibilidad y mantenimiento.', 'Es para webs que ya existen y necesitan orden, velocidad y continuidad.', 'photo-1497366811353-6870744d04b2'],
  ['Marca en expansión', 'editorial', 'mejoras y soporte', 'Un sistema editorial flexible para que cada nueva etapa se vea coherente.', 'Nuevas páginas, guía visual, casos de éxito, SEO básico y soporte.', 'Acompaña negocios que ya validaron su oferta y necesitan verse más grandes.', 'photo-1556761175-b413da4baf72']
];

window.styleCatalog = styleCatalog;

const storeCatalog = [
  ['Tienda tecnológica', 'productos', '⌁', 'Tecnología, accesorios y equipos presentados con claridad técnica.', 'Filtros por marca, comparación, especificaciones, stock, envío y garantía.'],
  ['Farmacia online', 'productos', '+', 'Una tienda confiable, ordenada y accesible para productos de salud.', 'Categorías por necesidad, buscador, ficha de producto, receta y consulta por WhatsApp.'],
  ['Moda y boutique', 'productos', '✦', 'Colecciones visuales que convierten inspiración en compras.', 'Lookbook, tallas, colores, favoritos, carrito y lanzamientos de temporada.'],
  ['Supermercado', 'productos', '▦', 'Compra rápida para catálogos grandes y pedidos recurrentes.', 'Categorías, ofertas, lista de compra, entrega por zona y productos relacionados.'],
  ['Restaurante y delivery', 'productos', '◒', 'Un menú apetitoso que hace fácil pedir desde cualquier dispositivo.', 'Menú visual, extras, horarios, zonas de entrega, reservas y seguimiento.'],
  ['Hogar y decoración', 'productos', '⌂', 'Un escaparate cálido para ayudar a imaginar cada producto en casa.', 'Ambientes, medidas, materiales, filtros, asesoría y catálogo por colección.'],
  ['Belleza y cosmética', 'productos', '✿', 'Una experiencia sensorial para descubrir rutinas y productos.', 'Quiz de recomendación, ingredientes, antes y después, suscripciones y reseñas.'],
  ['Cursos online', 'digital', '▹', 'Una plataforma clara para vender conocimiento y acompañar el aprendizaje.', 'Programa, módulos, acceso privado, progreso, testimonios y pago seguro.'],
  ['Software SaaS', 'digital', '◇', 'Una landing que explica el producto y lleva directo a la prueba.', 'Demo, funciones, planes, comparativa, métricas, onboarding y soporte.'],
  ['Reservas y citas', 'servicios', '◷', 'Una agenda digital para convertir interés en una cita confirmada.', 'Servicios, profesionales, horarios, calendario, pago y recordatorios.'],
  ['Membresías', 'servicios', '∞', 'Una comunidad con una razón clara para volver cada mes.', 'Planes, beneficios, contenido exclusivo, área privada, pagos recurrentes y soporte.'],
  ['Marketplace local', 'servicios', '＋', 'Varios vendedores reunidos en una experiencia simple y confiable.', 'Perfiles, categorías, búsqueda, valoraciones, pedidos, comisiones y contacto.'],
  ['Joyería online', 'productos', '◇', 'Una vitrina refinada para piezas que necesitan detalle y confianza.', 'Zoom de producto, materiales, medidas, certificados, reservas y empaque.'],
  ['Muebles a medida', 'productos', '▱', 'Catálogo visual para productos grandes, configurables y de alto valor.', 'Medidas, acabados, configurador, cotización, entrega y asesoría.'],
  ['Repuestos y autos', 'productos', '◉', 'Una búsqueda precisa para encontrar la pieza correcta sin perder tiempo.', 'Compatibilidad, filtros por vehículo, disponibilidad, envío y soporte técnico.'],
  ['Flores y regalos', 'productos', '❋', 'Una compra emocional, rápida y fácil de personalizar.', 'Ocasiones, dedicatorias, fechas, zonas de entrega, combos y checkout.'],
  ['Agencia de viajes', 'servicios', '✈', 'Experiencias organizadas para inspirar, comparar y reservar.', 'Destinos, paquetes, fechas, itinerarios, pagos y atención personalizada.'],
  ['Inmobiliaria', 'servicios', '⌂', 'Propiedades presentadas con información clara para acelerar decisiones.', 'Mapa, filtros, galerías, ficha técnica, visitas y contacto con agente.'],
  ['Consultoría profesional', 'servicios', '＋', 'Una tienda de servicios que convierte experiencia en solicitudes.', 'Paquetes, agenda, casos, preguntas frecuentes, pago y seguimiento.'],
  ['Productos digitales', 'digital', '↓', 'Descargas y recursos vendidos de forma inmediata y organizada.', 'Biblioteca, previews, licencias, pago, entrega automática y soporte.']
];
window.storeCatalog = storeCatalog;
const storeImageIds = ['photo-1518770660439-4636190af475', 'photo-1585435557343-3b092031a831', 'photo-1483985988355-763728e1935b', 'photo-1542838132-92c53300491e', 'photo-1515003197210-e0cd71810b5f', 'photo-1618221195710-dd6b41faaea6', 'photo-1556228578-8c89e6adf883', 'photo-1516321318423-f06f85e504b3', 'photo-1550751827-4bd374c3f58b', 'photo-1556742049-0cfed4f6a45d', 'photo-1529156069898-49953e39b3ac', 'photo-1556740749-887f6717d7e4', 'photo-1515562141207-7a88fb7ce338', 'photo-1555041469-a586c61ea9bc', 'photo-1558618666-fcd25c85cd64', 'photo-1490750967868-88aa4486c946', 'photo-1507525428034-b723cf961d3e', 'photo-1560518883-ce09059eeffa', 'photo-1556761175-b413da4baf72', 'photo-1556742049-0cfed4f6a45d'];
const storeBases = ['Catálogo + filtros + comparador', 'Catálogo por necesidad + consulta', 'Colecciones + lookbook + carrito', 'Categorías + ofertas + entrega', 'Menú + pedido + delivery', 'Ambientes + catálogo + asesoría', 'Rutinas + recomendador + carrito', 'Programa + acceso + progreso', 'Demo + planes + prueba', 'Servicios + agenda + pago', 'Planes + área privada + pagos', 'Vendedores + búsqueda + pedidos', 'Colecciones + zoom + reserva', 'Catálogo + configurador + cotización', 'Compatibilidad + stock + soporte', 'Ocasiones + dedicatoria + entrega', 'Destinos + paquetes + reserva', 'Propiedades + mapa + visita', 'Paquetes + agenda + seguimiento', 'Biblioteca + licencia + descarga'];
const storeCustomizations = ['Marcas, colores, comparativa y alertas de stock.', 'Recetas, permisos, entrega y consulta profesional.', 'Tallas, variantes, favoritos y lanzamientos.', 'Zonas, horarios, productos recurrentes y promociones.', 'Extras, propinas, horarios y seguimiento del pedido.', 'Materiales, medidas, ambientes y solicitud de asesoría.', 'Quiz, ingredientes, suscripciones y recomendaciones.', 'Módulos, certificados, comunidad y área del alumno.', 'Integraciones, planes, onboarding y soporte.', 'Profesionales, horarios, recordatorios y pagos.', 'Beneficios, niveles, contenido y renovación.', 'Perfiles, comisiones, valoraciones y moderación.', 'Metales, certificados, empaque y atención privada.', 'Acabados, colores, medidas, transporte y montaje.', 'Marca, modelo, año, ubicación y retiro en tienda.', 'Mensaje, fecha, presupuesto, zonas y entrega express.', 'Presupuesto, viajeros, fechas y asesor experto.', 'Tipo, precio, zona, características y recorrido virtual.', 'Sesiones, alcance, entregables, agenda y contrato.', 'Formatos, licencia, previews, entrega y actualizaciones.'];
window.storeImageIds = storeImageIds;
window.storeBases = storeBases;
window.storeCustomizations = storeCustomizations;
const storeGrid = document.querySelector('#store-grid');
if (storeGrid) {
  storeGrid.innerHTML = storeCatalog.map(([name, category, icon, description, features], index) => `
    <a class="store-card" href="details.html?store=${index + 1}" data-store-category="${category}">
      <span class="store-image"><img src="${imageBase}${storeImageIds[index]}?auto=format&fit=crop&w=700&q=80" alt="Imagen de ${name}" loading="lazy"><span class="store-number">${String(index + 1).padStart(2, '0')} / ${storeCatalog.length}</span></span><span class="store-icon" aria-hidden="true">${icon}</span><h3>${name}</h3><p>${description}</p><span class="store-base"><b>Base:</b> ${storeBases[index]}</span><span class="store-custom"><b>Personaliza:</b> ${storeCustomizations[index]}</span><span class="store-card-link">Ver estructura completa <span aria-hidden="true">↗</span></span>
    </a>
  `).join('');
  const storeCount = document.querySelector('#store-count');
  document.querySelectorAll('[data-store-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-store-filter]').forEach((item) => item.classList.remove('is-active'));
      button.classList.add('is-active');
      const filter = button.dataset.storeFilter;
      let visible = 0;
      document.querySelectorAll('.store-card').forEach((card) => {
        const show = filter === 'todos' || card.dataset.storeCategory === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) visible += 1;
      });
      storeCount.textContent = visible;
    });
  });
}

const styleGrid = document.querySelector('#style-grid');

if (styleGrid) {
styleGrid.innerHTML = styleCatalog.map(([name, category, service, description, includes, reason], index) => `
  <a class="style-card${index === 0 ? ' is-selected' : ''}" href="details.html?style=${index + 1}" data-style="${name}" data-category="${category}">
    <span class="style-image"><img src="${imageBase}${styleCatalog[index][6]}?auto=format&fit=crop&w=900&q=85" alt="Referencia visual de estilo ${name}" loading="lazy"><span class="style-index">${String(index + 1).padStart(2, '0')}</span></span>
    <span class="style-card-body"><strong>${name}</strong><span>${description}</span><span class="style-service">Servicio: ${service}</span></span>
    <span class="style-details"><span><b>Incluye:</b> ${includes}</span><span><b>Se recomienda porque:</b> ${reason}</span></span>
    <span class="style-card-body style-card-action"><em>Seleccionar estilo ↗</em></span>
  </a>
`).join('');

const styleCards = document.querySelectorAll('.style-card');
const filterButtons = document.querySelectorAll('.style-filters .filter-button');
const selectedStyle = document.querySelector('#selected-style');
const styleContact = document.querySelector('#style-contact');
const styleCount = document.querySelector('#style-count');
styleCount.textContent = styleCards.length;

function chooseStyle(card) {
  styleCards.forEach((item) => item.classList.remove('is-selected'));
  card.classList.add('is-selected');
  const styleName = card.dataset.style;
  selectedStyle.textContent = styleName;
  styleContact.href = `https://wa.me/18292186641?text=${encodeURIComponent(`Hola Raynel, me interesa un diseño ${styleName} para mi página.`)}`;
}

styleCards.forEach((card) => {
  card.addEventListener('click', () => chooseStyle(card));
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');
    const filter = button.dataset.filter;
    let visibleCount = 0;
    styleCards.forEach((card) => {
      const isVisible = filter === 'todos' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !isVisible);
      if (isVisible) visibleCount += 1;
    });
    styleCount.textContent = visibleCount;
  });
});
}

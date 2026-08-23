const detailRoot = document.querySelector('#detail-content');
const params = new URLSearchParams(window.location.search);
const isStore = params.has('store');
const detailIndex = Math.max(1, Number(params.get(isStore ? 'store' : 'style') || 1)) - 1;
const store = window.storeCatalog?.[detailIndex];
const style = window.styleCatalog?.[detailIndex];
const detail = isStore ? store : style;
const detailName = isStore ? store[0] : style[0];
const detailCategory = isStore ? store[1] : style[1];
const detailService = isStore ? 'tiendas online' : style[2];
const detailDescription = isStore ? store[3] : style[3];
const detailIncludes = isStore ? store[4] : style[4];
const detailReason = isStore ? `Este modelo está pensado para que tus clientes encuentren, comparen y compren con confianza. La estructura se adapta a tu inventario, tu proceso de entrega y la forma en que atiendes.` : style[5];
const detailImageId = isStore ? window.storeImageIds[detailIndex] : style[6];
const detailImage = `https://images.unsplash.com/${detailImageId}?auto=format&fit=crop&w=1600&q=90`;
const whatsappText = encodeURIComponent(`Hola Raynel, quiero hablar sobre ${isStore ? 'la tienda ' : 'el estilo '}${detailName} para mi proyecto.`);
const detailBase = isStore ? window.storeBases[detailIndex] : 'Estructura visual, jerarquía de contenido y llamadas a la acción.';
const detailCustom = isStore ? window.storeCustomizations[detailIndex] : 'Colores, tipografía, imágenes, secciones y tono de comunicación.';

document.title = `${detailName} | Raynel Custodio Dev`;
detailRoot.innerHTML = `
  <section class="detail-hero">
    <div class="detail-hero-copy">
      <a class="back-link" href="index.html#${isStore ? 'tiendas' : 'estilos'}">← Volver al explorador</a>
      <p class="eyebrow"><span class="status-dot"></span> ${isStore ? 'Modelo de tienda' : 'Referencia de estilo'} ${String(detailIndex + 1).padStart(2, '0')} / ${isStore ? window.storeCatalog.length : window.styleCatalog.length}</p>
      <p class="detail-category">${detailCategory} · ${detailService}</p>
      <h1>${detailName}</h1>
      <p class="detail-lead">${detailDescription}</p>
      <a class="button button-primary" href="https://wa.me/18292186641?text=${whatsappText}" target="_blank" rel="noreferrer">${isStore ? 'Diseñar esta tienda' : 'Elegir este estilo'} <span aria-hidden="true">↗</span></a>
    </div>
    <div class="detail-image-wrap"><img src="${detailImage}" alt="Referencia visual de ${isStore ? 'la tienda' : 'el estilo'} ${detailName}"><span class="detail-image-label">RC / ${isStore ? 'STORE GUIDE' : 'STYLE GUIDE'}</span></div>
  </section>
  <section class="detail-info">
    <div class="detail-info-heading"><p class="eyebrow">La idea detrás</p><h2>Una dirección visual<br><i>con propósito.</i></h2></div>
    <div class="detail-info-content">
      <article><span class="detail-number">01</span><h3>${isStore ? 'Base de la tienda' : '¿Qué tendrá?'}</h3><p>${isStore ? detailBase : detailIncludes}</p></article>
      <article><span class="detail-number">02</span><h3>¿Por qué elegirlo?</h3><p>${detailReason}</p></article>
      <article><span class="detail-number">03</span><h3>${isStore ? '¿Qué se puede personalizar?' : 'Servicio recomendado'}</h3><p>${isStore ? `${detailCustom} ${detailIncludes}` : `Este enfoque funciona especialmente bien para <strong>${detailService}</strong>. Lo adaptaremos a tus objetivos, contenido y clientes.`}</p></article>
    </div>
  </section>
  <section class="detail-next">
    <div><p class="eyebrow">Siguiente paso</p><h2>Hagamos que esta<br><i>referencia sea tuya.</i></h2></div>
    <div class="detail-next-actions"><p>La referencia es un punto de partida. El resultado final se construye con tu identidad, tus necesidades y la acción que quieres provocar.</p><a class="button button-primary" href="https://wa.me/18292186641?text=${whatsappText}" target="_blank" rel="noreferrer">Hablar por WhatsApp <span aria-hidden="true">↗</span></a><a class="text-link" href="mailto:raynelcustodiodev@gmail.com?subject=Consulta sobre ${encodeURIComponent(detailName)}">Enviar correo <span aria-hidden="true">↗</span></a></div>
  </section>
`;

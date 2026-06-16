/* ═══════════════════════════════════════════════════════════════
   ÁLBUM · configuración de fotos y videos
   ═══════════════════════════════════════════════════════════════ */

const MEDIA = [
  { src:"media/cresp.mp4",      type:"vid", icon:"💜", title:"La primera canción",    msg:"Eres la única a la que le he dedícado canciones y este video lo hice en una ocación en la que me encontraba muy triste ya que muchas cosas estaban pasando por mi cabeza, sin embargo ahí estuviste para mi, como nadie. No sé si lo notaste, pero se supone que los de la imagen somos nosotros jaja" },
  { src:"media/cumple_22.jpg",type:"img", icon:"🎂", title:"Cumpleaños 22",         msg:"Hice este dibujo en tu cumpleaños 22, hacer ese pastel fue un dolor de trasero jaja, disfruté dibujar cada detalle :)" },
  { src:"media/los3.jpg",     type:"img", icon:"📚", title:"Así nos imaginé",        msg:"Cuando hice este dibujo imaginaba que el día que nos encotraramos sería de esta forma, me quedó deforme ;-;." },
  { src:"media/canciones.jpg",type:"img", icon:"🦋", title:"Pequeños fragmentos",   msg:"Recuerdo cuando hice este dibujo, simplemente estaba inspirado y coloqué fragmentos de algunas canciones en el." },
  { src:"media/luz.jpg",      type:"img", icon:"✨", title:"Un recuerdo plasmado",   msg:"Cuando empezamos a jugar minecraft te perdias mucho, aquel día fue nuestra primera aventura juntos, recuerdo que yo iba guiando y cuando voltee venías bajando una pequeña colina con dos vacas secuestradas, no sé porque lloro al escribir esto, aquel momento se quedó grabado en mi y lo recuerdo como uno de los más lindos contigo, todo lo que pude hacer fue dibujarlo. Aunque a veces no la sientas, yo siempre te veo brillar." },
  { src:"media/grad.jpg",     type:"img", icon:"👩‍🎓",title:"Graduación",            msg:"El día que te graduaste y finalmente pudiste decirle adios a esa etapa, estuve en el directo toda la hora esperando a verte, cuando finalmente te vi me sentí muy orgulloso y muy feliz, me alegra mucho haber estado ahí. Ayudarte hasta con la cosa más simple siempre me hizo muy feliz." },
  { src:"media/chamb.jpg",    type:"img", icon:"👜", title:"Trabajando",             msg:"Hice este dibujo con la esperanza de alegrarte el día, no parabas decir que tenias sueño, todo lo que hice fue plasmarte en tu deseo de dormir" },
  { src:"media/nav_1.jpg",    type:"img", icon:"🤶", title:"Navidad",               msg:"Hice este dibujo en una navidad muy triste, sé que te gusto y te alegró un ratito la noche. Por aquella y mas navidades juntos 😁" },
  { src:"media/cumple_24.jpg",type:"img", icon:"🎂", title:"Cumpleaños 24",         msg:"No sabía que hacerte, estuve varios días buscando algo, entonces decidí improvisar y combinar varios dibujos, el resultado no quedó tan mal jaja" },
  { src:"media/nosotros.jpg", type:"img", icon:"🎮", title:"tft",                   msg:"Recuerdo las risas de esa madrugada, simplemente nosotros" },
  { src:"media/starve.jpg",   type:"img", icon:"🎮", title:"Starve",                msg:"Esta represtanción de ti la hice con alguno de tus atributos y cosas de aquel entonces, poco ha cambiado, recuerda que me sigues importando y hoy más que nunca" },
  { src:"media/lulu.jpg",     type:"img", icon:"🎮", title:"Cumpleaños 21",         msg:"Este dibujo lo hice en la tarde del 26 de enero, peleando con Ana porque necesitaba la computadora jaja fue otra combinación de varios dibujos" },
  { src:"media/we.jpeg",      type:"img", icon:"🎭", title:"Nosotros",              msg:"¿Recuerdas esa videollamada? Yo estaba nervioso y luego me dijiste que nomas me mirabas para ver si me reía, pensé que era mi imaginación pero lo hacías aproposito 🤬. No sabes cuanto te quiero ni lo mucho que vales para mi, eres la persona más especial que tengo y aunque con altos y bajos sin importar lo que pase siemre, absolutamente siempre voy a estar aquí esperandote" },
  { src:"media/casa.png",     type:"img", icon:"🏠", title:"Las casas",             msg:"Aquellas casas que estuvimos toda una madrugada construyendo, una pena terrible perder ese mundo 😥" },
  { src:"media/among.jpg",    type:"img", icon:"🎮", title:"US",                    msg:"Recuerdo una tarde que te despertabas y estabamos en llamada Hell, tu y yo, luego de despertar lo primero que dijiste fue 'quieres jugar among us', fue un gran 2021 ☺" },  
  { src: "media/casamc.jpeg",  type: "img", icon: "🏠",title: "Construcción",         msg: "Cuando me ayudaste con mi cuarto en la casa con la cascada subterranea 😁, tengo muchos recuerdos de ese mundo" },
  { src: "media/vidimp.mp4",   type: "vid",   icon: "🤣",title: "?",                    msg: "¿Por qué es relavante? Este video me lo ensañaste una madrugada de esas en las que nos quedabámos hasta las 5 hablando de la cosa más random que se nos ocurriera"},
  { src: "media/mcraft.mp4",   type: "vid", icon: "🤣", title: "Aquel recuerdo",      msg: "Fueron días muy 'pacificos'"},
  { src: "media/cump.jpeg",    type: "img",icon: "🍰", title: "Cumpleaños",msg: "Ese día Hellsito me escribió por privado para hacerte un pastel, estuve una hora buscando un huevo que no encontré :c"},
  { src:"media/part.mp4",     type:"vid", icon:"🤣", title:"Diversión",             msg:"Estoy feliz por ser parte de este momento jaja" },
];

/* ═══════════════════════════════════════════════════════════════
   Detección de dispositivo
   ═══════════════════════════════════════════════════════════════ */
const IS_MOBILE = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || innerWidth < 600;

/* ═══════════════════════════════════════════════════════════════
   Constantes — más conservadoras en móvil
   ═══════════════════════════════════════════════════════════════ */
const MIN_CARD  = IS_MOBILE ? 100 : 130;
const MAX_CARD  = IS_MOBILE ? 160 : 220;
const FRICTION  = 0.85;
const BOUNCE    = 0.38;
const PUSH      = 0.04;
const MAX_PUSH  = 1.0;
const SLEEP_VEL = IS_MOBILE ? 0.12 : 0.05; // móvil se duerme antes

const stage      = document.getElementById('stage');
const scrollArea = document.getElementById('scroll-area');
const cards      = [];

function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

function calcStageHeight(total) {
  const cols = Math.ceil(Math.sqrt(total * 1.35));
  const rows = Math.ceil(total / cols);
  return Math.max(innerHeight, rows * (MAX_CARD + 60) + 100);
}

function randomPos(idx, total) {
  const cols   = Math.ceil(Math.sqrt(total * 1.35));
  const col    = idx % cols;
  const row    = Math.floor(idx / cols);
  const cw     = innerWidth / cols;
  const stageH = calcStageHeight(total);
  const rh     = (stageH - 80) / Math.ceil(total / cols);
  return {
    x: clamp(cw*col + cw*0.15 + Math.random()*cw*0.55, 6, innerWidth - MAX_CARD - 6),
    y: clamp(80 + rh*row + rh*0.10 + Math.random()*rh*0.65, 80, stageH - MAX_CARD - 10),
  };
}

/* ── Drag global ── */
let dragState = null, dragMoved = false, dragStartT = 0;
let dragLastVx = 0, dragLastVy = 0, dragPx = 0, dragPy = 0, dragOx = 0, dragOy = 0;

document.addEventListener('mousemove', e => {
  if (!dragState) return;
  const nx = e.clientX - dragOx, ny = e.clientY - dragOy + (scrollArea.scrollTop || 0);
  if (Math.abs(nx - dragState.x) + Math.abs(ny - dragState.y) > 5) dragMoved = true;
  dragLastVx = e.clientX - dragPx; dragLastVy = e.clientY - dragPy;
  dragPx = e.clientX; dragPy = e.clientY;
  dragState.x = nx; dragState.y = ny;
  dragState.el.style.left = nx + 'px'; dragState.el.style.top = ny + 'px';
}, { passive: true });

document.addEventListener('touchmove', e => {
  if (!dragState) return;
  e.preventDefault();
  const t = e.touches[0];
  const nx = t.clientX - dragOx, ny = t.clientY - dragOy + (scrollArea.scrollTop || 0);
  if (Math.abs(nx - dragState.x) + Math.abs(ny - dragState.y) > 5) dragMoved = true;
  dragLastVx = t.clientX - dragPx; dragLastVy = t.clientY - dragPy;
  dragPx = t.clientX; dragPy = t.clientY;
  dragState.x = nx; dragState.y = ny;
  dragState.el.style.left = nx + 'px'; dragState.el.style.top = ny + 'px';
}, { passive: false });

function endDrag() {
  if (!dragState) return;
  dragState.dragging = false; dragState.sleeping = false;
  dragState.el.classList.remove('dragging');
  if (!dragMoved && Date.now() - dragStartT < 320) {
    dragState.el.classList.toggle('flipped');
  } else {
    // En móvil reducir inercia para que no vuelen tanto
    const inercia = IS_MOBILE ? 0.4 : 0.65;
    dragState.vx = dragLastVx * inercia;
    dragState.vy = dragLastVy * inercia;
  }
  dragState = null;
}
document.addEventListener('mouseup',  endDrag);
document.addEventListener('touchend', endDrag);

/* ── Construcción de tarjetas ── */
function buildCard(item, idx) {
  const pos = randomPos(idx, MEDIA.length);

  const el = document.createElement('div');
  el.className = 'card';
  // En móvil: sin animación float (ahorra GPU)
  if (IS_MOBILE) {
    el.style.cssText = `left:${pos.x}px;top:${pos.y}px;width:${MIN_CARD}px;height:${MIN_CARD}px;animation:none;container-type:size`;
  } else {
    el.style.cssText = `left:${pos.x}px;top:${pos.y}px;width:${MIN_CARD}px;height:${MIN_CARD}px;animation-duration:${(3.4+Math.random()*2.4).toFixed(2)}s;animation-delay:${(-Math.random()*4).toFixed(2)}s;container-type:size`;
  }

  const inner = document.createElement('div');
  inner.className = 'card-inner';

  const front = document.createElement('div');
  front.className = 'card-front';

  let mediaEl;
  if (item.type === 'vid') {
    mediaEl = document.createElement('video');
    mediaEl.src = item.src;
    mediaEl.muted = true; mediaEl.loop = true; mediaEl.playsInline = true;
    mediaEl.preload = 'none';
    // En móvil NO autoplay los videos en miniatura — demasiado pesado
    if (!IS_MOBILE) mediaEl.autoplay = true;
    const badge = document.createElement('div');
    badge.className = 'video-badge'; badge.textContent = '▶';
    front.appendChild(badge);
  } else {
    mediaEl = document.createElement('img');
    mediaEl.src = item.src; mediaEl.alt = item.title;
    mediaEl.draggable = false; mediaEl.loading = 'lazy';
  }
  front.appendChild(mediaEl);

  const ov = document.createElement('div'); ov.className = 'front-overlay';
  const lb = document.createElement('div'); lb.className = 'front-label';
  lb.textContent = item.title; ov.appendChild(lb); front.appendChild(ov);

  const back = document.createElement('div');
  back.className = 'card-back';
  back.innerHTML = `<div class="back-icon">${item.icon}</div><div class="back-title">${item.title}</div><div class="back-msg">${item.msg}</div><div class="close-hint">toca para cerrar</div>`;

  inner.appendChild(front); inner.appendChild(back);
  el.appendChild(inner); stage.appendChild(el);

  const state = { el, x: pos.x, y: pos.y, w: MIN_CARD, h: MIN_CARD, vx: 0, vy: 0, dragging: false, sleeping: false };

  /* Tamaño real según proporción */
  function applySize(nw, nh) {
    const ratio = nw / nh;
    let w, h;
    if (ratio >= 1) {
      w = clamp(Math.round(Math.min(nw / 2.8, MAX_CARD)), MIN_CARD, MAX_CARD);
      h = Math.round(w / ratio);
    } else {
      h = clamp(Math.round(Math.min(nh / 2.8, MAX_CARD)), MIN_CARD, MAX_CARD);
      w = Math.round(h * ratio);
    }
    h = Math.max(h, 90);
    state.w = w; state.h = h;
    el.style.width = w + 'px'; el.style.height = h + 'px';
  }

  if (item.type === 'vid') {
    mediaEl.addEventListener('loadedmetadata', () => applySize(mediaEl.videoWidth, mediaEl.videoHeight), { once: true });
  } else {
    if (mediaEl.complete && mediaEl.naturalWidth) applySize(mediaEl.naturalWidth, mediaEl.naturalHeight);
    else mediaEl.addEventListener('load', () => applySize(mediaEl.naturalWidth, mediaEl.naturalHeight), { once: true });
  }

  /* Drag */
  function startDrag(cx, cy) {
    if (dragState) return;
    dragState = state; dragMoved = false;
    dragStartT = Date.now(); dragLastVx = 0; dragLastVy = 0;
    dragPx = cx; dragPy = cy;
    dragOx = cx - state.x;
    dragOy = cy - state.y + (scrollArea.scrollTop || 0);
    state.dragging = true; el.classList.add('dragging');
  }

  el.addEventListener('mousedown',  e => { e.preventDefault(); startDrag(e.clientX, e.clientY); }, { passive: false });
  el.addEventListener('touchstart', e => { e.preventDefault(); startDrag(e.touches[0].clientX, e.touches[0].clientY); }, { passive: false });
  el.addEventListener('dblclick',   e => { e.stopPropagation(); openModal(item); });

  cards.push(state);
}

MEDIA.forEach(buildCard);

const stageH = calcStageHeight(MEDIA.length);
stage.style.height = stageH + 'px';

/* ── LOOP DE FÍSICA ── */
// En móvil: throttle a ~30fps para no quemar la CPU
const FRAME_MS = IS_MOBILE ? 33 : 0;
let lastPhysicsT = 0;

(function loop(t) {
  requestAnimationFrame(loop);

  if (IS_MOBILE && t - lastPhysicsT < FRAME_MS) return;
  lastPhysicsT = t;

  for (let i = 0; i < cards.length; i++) {
    const c = cards[i];
    if (c.dragging) continue;
    if (c.sleeping) continue;

    c.vx *= FRICTION; c.vy *= FRICTION;

    if (Math.abs(c.vx) < SLEEP_VEL && Math.abs(c.vy) < SLEEP_VEL) {
      c.vx = 0; c.vy = 0; c.sleeping = true; continue;
    }

    c.x += c.vx; c.y += c.vy;

    const maxX = innerWidth - c.w - 4;
    const maxY = stageH - c.h - 4;
    if (c.x < 4)    { c.x = 4;    c.vx =  Math.abs(c.vx) * BOUNCE; }
    if (c.x > maxX) { c.x = maxX; c.vx = -Math.abs(c.vx) * BOUNCE; }
    if (c.y < 72)   { c.y = 72;   c.vy =  Math.abs(c.vy) * BOUNCE; }
    if (c.y > maxY) { c.y = maxY; c.vy = -Math.abs(c.vy) * BOUNCE; }

    // Colisiones: en móvil solo con las 4 cartas más cercanas
    const limit = IS_MOBILE ? Math.min(i + 5, cards.length) : cards.length;
    for (let j = i + 1; j < limit; j++) {
      const b = cards[j];
      const dx = (c.x + c.w/2) - (b.x + b.w/2);
      const dy = (c.y + c.h/2) - (b.y + b.h/2);
      if (Math.abs(dx) >= c.w || Math.abs(dy) >= c.h) continue;
      const minX = (c.w + b.w) / 2, minY = (c.h + b.h) / 2;
      const overlapX = minX - Math.abs(dx), overlapY = minY - Math.abs(dy);
      const fx = overlapX < overlapY ? (dx > 0 ? 1 : -1) * overlapX * PUSH : 0;
      const fy = overlapX < overlapY ? 0 : (dy > 0 ? 1 : -1) * overlapY * PUSH;
      if (!c.dragging) { c.vx = clamp(c.vx + fx, -MAX_PUSH, MAX_PUSH); c.vy = clamp(c.vy + fy, -MAX_PUSH, MAX_PUSH); c.sleeping = false; }
      if (!b.dragging) { b.vx = clamp(b.vx - fx, -MAX_PUSH, MAX_PUSH); b.vy = clamp(b.vy - fy, -MAX_PUSH, MAX_PUSH); b.sleeping = false; }
    }

    c.el.style.left = c.x + 'px';
    c.el.style.top  = c.y + 'px';
  }
})();

/* ── ESTRELLAS — desactivadas en móvil ── */
(function() {
  const cv = document.getElementById('stars');
  if (IS_MOBILE) {
    // Ocultar canvas en móvil, ahorrar GPU
    cv.style.display = 'none';
    return;
  }

  const cx = cv.getContext('2d');
  let W, H, stars = [];
  function resize() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
  function seed() {
    stars = Array.from({ length: 80 }, () => ({
      x: Math.random()*W, y: Math.random()*H,
      r: 0.3 + Math.random()*1.2, a: 0.4 + Math.random()*0.6,
      sp: 0.003 + Math.random()*0.007, ph: Math.random()*Math.PI*2,
      col: Math.random() > 0.55 ? 0 : 1
    }));
  }
  const C0 = (a) => `rgba(200,140,230,${a.toFixed(2)})`;
  const C1 = (a) => `rgba(240,200,255,${a.toFixed(2)})`;
  let lastT = 0;
  function draw(t) {
    if (t - lastT < 33) { requestAnimationFrame(draw); return; }
    lastT = t;
    cx.clearRect(0, 0, W, H);
    for (let i = 0; i < stars.length; i++) {
      const st = stars[i];
      const al = st.a * (0.35 + 0.65 * Math.sin(st.ph + t * st.sp));
      cx.beginPath(); cx.arc(st.x, st.y, st.r, 0, Math.PI*2);
      cx.fillStyle = st.col === 0 ? C0(al) : C1(al);
      cx.fill();
    }
    requestAnimationFrame(draw);
  }
  window.addEventListener('resize', () => { resize(); seed(); });
  resize(); seed(); draw(0);
})();

/* ── PARTÍCULAS — menos en móvil ── */
(function() {
  if (IS_MOBILE) return; // sin partículas en móvil
  const cols = ['rgba(200,100,200,.65)','rgba(180,110,230,.55)','rgba(230,150,200,.5)','rgba(160,80,210,.5)'];
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('div');
    el.className = 'spark';
    const sz = 1.5 + Math.random()*3.5;
    el.style.cssText = `width:${sz}px;height:${sz}px;background:${cols[i%4]};left:${Math.random()*100}%;bottom:0;animation-duration:${(9+Math.random()*10).toFixed(1)}s;animation-delay:${(Math.random()*14).toFixed(1)}s`;
    frag.appendChild(el);
  }
  document.body.appendChild(frag);
})();

/* ── MODAL ── */
const backdrop = document.getElementById('modal-backdrop');
const mImg     = document.getElementById('modal-media');
const mVid     = document.getElementById('modal-media-video');
const mBg      = document.getElementById('modal-media-bg');
const mTitle   = document.getElementById('modal-title');
const mMsg     = document.getElementById('modal-msg');

function openModal(item) {
  if (item.type === 'vid') {
    mImg.style.display = 'none'; mBg.style.backgroundImage = '';
    mVid.style.display = 'block'; mVid.src = item.src; mVid.play().catch(()=>{});
  } else {
    mVid.style.display = 'none'; mVid.pause(); mVid.src = '';
    mImg.style.display = 'block'; mImg.src = item.src;
    mBg.style.backgroundImage = `url('${item.src}')`;
  }
  mTitle.textContent = item.icon + '  ' + item.title;
  mMsg.textContent   = item.msg;
  backdrop.classList.add('show');
}

function closeModal() {
  backdrop.classList.remove('show');
  mVid.pause(); mVid.src = '';
}

document.getElementById('modal-close').addEventListener('click', closeModal);
backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ── ZOOM EN MODAL (solo desktop) ── */
(function() {
  if (IS_MOBILE) return;
  let scale = 1, ox = 0, oy = 0;
  function resetZoom() { scale = 1; ox = 0; oy = 0; applyTransform(); }
  function applyTransform() {
    mImg.style.transform = `scale(${scale}) translate(${ox}px,${oy}px)`;
    mImg.style.cursor = scale > 1 ? 'grab' : 'default';
  }
  document.getElementById('modal-media-wrap').addEventListener('wheel', e => {
    e.preventDefault();
    scale = clamp(scale + (e.deltaY > 0 ? -0.15 : 0.15), 1, 4);
    if (scale === 1) { ox = 0; oy = 0; }
    applyTransform();
  }, { passive: false });
  let zdrag = false, sx = 0, sy = 0, sox = 0, soy = 0;
  document.getElementById('modal-media-wrap').addEventListener('mousedown', e => {
    if (scale <= 1) return;
    zdrag = true; sx = e.clientX; sy = e.clientY; sox = ox; soy = oy;
    mImg.style.cursor = 'grabbing'; e.preventDefault();
  });
  document.addEventListener('mousemove', e => {
    if (!zdrag) return;
    ox = sox + (e.clientX - sx) / scale; oy = soy + (e.clientY - sy) / scale;
    applyTransform();
  });
  document.addEventListener('mouseup', () => {
    if (!zdrag) return; zdrag = false;
    mImg.style.cursor = scale > 1 ? 'grab' : 'default';
  });
  document.getElementById('modal-close').addEventListener('click', resetZoom);
  document.getElementById('modal-backdrop').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-backdrop')) resetZoom();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') resetZoom(); });
})();

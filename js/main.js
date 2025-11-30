
document.addEventListener('DOMContentLoaded', function() {
  // ---------- Variables ----------
  const body = document.body;
  const themeBtn = document.getElementById('themeBtn');
  const navToggle = document.getElementById('navToggle');
  const navList = document.querySelector('.nav-list');
  const showHintBtn = document.getElementById('showHint');

  // ---------- Tema (persistente) ----------
  try {
    const currentTheme = localStorage.getItem('animelab-theme');
    if (currentTheme === 'light') body.classList.add('light');
    if (themeBtn) {
      themeBtn.textContent = body.classList.contains('light') ? '☀️' : '🌙';
      themeBtn.addEventListener('click', function(){
        body.classList.toggle('light');
        const isLight = body.classList.contains('light');
        localStorage.setItem('animelab-theme', isLight ? 'light' : 'dark');
        themeBtn.textContent = isLight ? '☀️' : '🌙';
      });
    }
  } catch(e){ console.warn('Tema: error', e); }

  // ---------- Nav mobile ----------
  if (navToggle && navList) {
    navToggle.addEventListener('click', function(){
      const expanded = navToggle.getAttribute('aria-expanded') === 'true' || false;
      navToggle.setAttribute('aria-expanded', !expanded);
      navList.classList.toggle('show');
    });
  }

  // ---------- Lightbox (gallery) ----------
  window.openLightbox = function(src){
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightboxImg');
    if (!lb || !lbImg) return;
    lbImg.src = src;
    lb.style.display = 'flex';
  };
  window.closeLightbox = function(e){
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    if (!e || e.target === lb || e.target.id === 'lightboxImg') {
      const lbImg = document.getElementById('lightboxImg');
      if (lbImg) lbImg.src = '';
      lb.style.display = 'none';
    }
  };
  const lb = document.getElementById('lightbox');
  if (lb) lb.addEventListener('click', closeLightbox);

  // ---------- Perfil demo ----------
  window.showProfile = function(name){
    const bio = {
      'Sakura': 'Sakura — ninja aprendiz. Habilidad: poda elemental.',
      'Ryu': 'Ryu — piloto de mecha. Habilidad: tácticas defensivas.',
      'Luna': 'Luna — astrónoma hechicera. Habilidad: manipulación gravitatoria.'
    };
    alert(bio[name] || 'Perfil no encontrado');
  };

  // ---------- Formulario contacto ----------
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function(ev){
      ev.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const emailValid = /\S+@\S+\.\S+/.test(email);
      if (!name || !email || !message || !emailValid) {
        alert('Por favor completa correctamente todos los campos (nombre, correo válido, mensaje).');
        return;
      }
      alert('¡Gracias, ' + name + '! Tu mensaje ha sido recibido (simulado).');
      form.reset();
    });
  }

  // ---------- Hint button ----------
  if (showHintBtn) {
    showHintBtn.addEventListener('click', function(){
      const hint = document.createElement('div');
      hint.className = 'hint';
      hint.textContent = 'Pista: Revisa css/style.css para encontrar variables y layout. Revisa js/main.js para ver eventos.';
      document.querySelector('.hero').appendChild(hint);
      setTimeout(()=> hint.remove(), 6000);
    });
  }

  // ---------- Modal de Noticias ----------
  const noticias = {
    1: {
      img: "img/noticia1.png",
      titulo: 'Presentación de personaje - Durin, "el Fuego Inextinguible"',
      texto: 'Durin abre una nueva página en la historia, esforzándose por aprender a ser un verdadero humano. Este episodio especial muestra su viaje y pruebas que lo moldean.'
    },
    2: {
      img: "img/noticia2.png",
      titulo: 'Avance de la versión «Canción lunar: Interludio»',
      texto: 'El avance revela paisajes nocturnos y nuevas misiones. Llegarán eventos temporales con recompensas exclusivas y música inédita.'
    },
    3: {
      img: "img/noticia3.png",
      titulo: 'Tareas del Aquelarre',
      texto: 'La Biblioteca de Mondstadt ha recibido varios libros especiales; entre ellos uno con secretos que desbloquean misiones cooperativas para todo el equipo.'
    }
  };
  window.openNews = function(id) {
    const data = noticias[id];
    if (!data) return;
    const modal = document.getElementById('modalNoticias');
    const img = document.getElementById('modalImg');
    const title = document.getElementById('modalTitulo');
    const text = document.getElementById('modalTexto');
    if (!modal || !img || !title || !text) return;
    img.src = data.img;
    title.textContent = data.titulo;
    text.textContent = data.texto;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
  };
  window.cerrarNoticia = function() {
    const modal = document.getElementById('modalNoticias');
    if (!modal) return;
    modal.classList.remove('show');
    document.body.style.overflow = '';
  };
  const modalEl = document.getElementById('modalNoticias');
  if (modalEl) modalEl.addEventListener('click', function(e){
    if (e.target === modalEl) cerrarNoticia();
  });

 // ---------- Modal Acerca de AnimeLab ----------
const btnAbout = document.getElementById('btnAbout');
const aboutSection = document.getElementById('aboutSection');
const closeAboutBtn = document.getElementById('closeAbout');

if (btnAbout && aboutSection && closeAboutBtn) {
 btnAbout.addEventListener('click', () => {
  aboutSection.classList.add('show');
  document.body.style.overflow = 'hidden';
});

closeAboutBtn.addEventListener('click', () => {
  aboutSection.classList.remove('show');
  document.body.style.overflow = '';
});

aboutSection.addEventListener('click', (e) => {
  if (e.target === aboutSection) {
    aboutSection.classList.remove('show');
    document.body.style.overflow = '';
  }
});

}


  // ---------- End DOMContentLoaded ----------
});

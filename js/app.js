// ── NAVEGACIÓN ENTRE MÓDULOS ──
function navigate(page) {
  // Desactivar todas las páginas
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  // Activar la página seleccionada
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  // Activar ítem del menú
  const navItem = document.querySelector('[data-page="' + page + '"]');
  if (navItem) navItem.classList.add('active');

  // Actualizar toolbar
  updateToolbar(page);
}

function updateToolbar(page) {
  const titles = {
    dashboard: { title: '🏠 Dashboard', crumb: 'Inicio' },
    materias:  { title: '📚 Materias',  crumb: 'Materias' },
    accesos:   { title: '🔐 Control de Accesos', crumb: 'Control de Accesos' },
    novedades: { title: '🔔 Novedades', crumb: 'Novedades' },
  };

  const info = titles[page] || titles.dashboard;
  document.getElementById('toolbar-title').textContent = info.title;
  document.getElementById('toolbar-crumb').textContent = info.crumb;
}

// ── SIDEBAR RESPONSIVE ──
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ── DATOS DE MATERIAS ──
const materias = [
  { nombre: 'Matemáticas',       desc: 'Álgebra, geometría y pensamiento lógico-matemático.',   icon: '📐', color: '#1a3a5c', bg: '#e8f0ff', progreso: 72, alumnos: 34, sesiones: 18 },
  { nombre: 'Español',           desc: 'Comunicación, lectura, escritura y comprensión lectora.', icon: '📖', color: '#059669', bg: '#e6f7f1', progreso: 85, alumnos: 34, sesiones: 22 },
  { nombre: 'Ciencias',          desc: 'Biología, física, química y ciencias de la naturaleza.',  icon: '🔬', color: '#7c3aed', bg: '#f3eeff', progreso: 60, alumnos: 31, sesiones: 15 },
  { nombre: 'Historia',          desc: 'Historia de México, universal y ciencias sociales.',      icon: '🏛️', color: '#b45309', bg: '#fff7e6', progreso: 78, alumnos: 34, sesiones: 19 },
  { nombre: 'Geografía',         desc: 'Geografía de México, mundial y medio ambiente.',          icon: '🌍', color: '#0284c7', bg: '#e0f4ff', progreso: 50, alumnos: 30, sesiones: 12 },
  { nombre: 'Formación Cívica',  desc: 'Valores, derechos, ciudadanía y vida democrática.',       icon: '⚖️', color: '#dc2626', bg: '#fff0f0', progreso: 65, alumnos: 34, sesiones: 16 },
  { nombre: 'Tecnología',        desc: 'Diseño, innovación y uso responsable de la tecnología.',  icon: '💡', color: '#d97706', bg: '#fffbeb', progreso: 40, alumnos: 28, sesiones: 10 },
  { nombre: 'Ed. Física',        desc: 'Actividad física, salud, deporte y bienestar integral.',  icon: '🏃', color: '#16a34a', bg: '#eaffea', progreso: 90, alumnos: 34, sesiones: 24 },
];

function renderMaterias() {
  const grid = document.getElementById('materias-grid');
  grid.innerHTML = materias.map(m => `
    <div class="materia-card" onclick="alert('Abriendo ${m.nombre}...')">
      <div class="materia-card-header" style="background:${m.color}"></div>
      <div class="materia-card-body">
        <div class="materia-card-icon" style="background:${m.bg}; color:${m.color}">${m.icon}</div>
        <h3>${m.nombre}</h3>
        <p>${m.desc}</p>
        <div class="materia-progress">
          <div class="materia-progress-bar" style="width:${m.progreso}%; background:${m.color}"></div>
        </div>
        <div class="materia-meta">
          <span>👥 ${m.alumnos} alumnos</span>
          <span>📅 ${m.sesiones} sesiones</span>
          <span style="font-weight:600; color:${m.color}">${m.progreso}%</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ── DATOS DE ACCESOS ──
const accesos = [
  { nombre: 'Laura Ramírez',      rol: 'Docente de Matemáticas',   hora: '07:42', fecha: 'Hoy', inicial: 'LR', col1: '#1a3a5c', col2: '#e8f0ff' },
  { nombre: 'Carlos Mendoza',     rol: 'Director',                  hora: '07:55', fecha: 'Hoy', inicial: 'CM', col1: '#059669', col2: '#e6f7f1' },
  { nombre: 'Ana Flores',         rol: 'Docente de Español',        hora: '08:02', fecha: 'Hoy', inicial: 'AF', col1: '#7c3aed', col2: '#f3eeff' },
  { nombre: 'Roberto Gutiérrez',  rol: 'Administrativo',            hora: '08:15', fecha: 'Hoy', inicial: 'RG', col1: '#b45309', col2: '#fff7e6' },
  { nombre: 'María Torres',       rol: 'Docente de Ciencias',       hora: '08:30', fecha: 'Hoy', inicial: 'MT', col1: '#0284c7', col2: '#e0f4ff' },
  { nombre: 'José Hernández',     rol: 'Docente de Historia',       hora: '08:44', fecha: 'Hoy', inicial: 'JH', col1: '#dc2626', col2: '#fff0f0' },
  { nombre: 'Patricia López',     rol: 'Orientadora',               hora: '09:00', fecha: 'Hoy', inicial: 'PL', col1: '#d97706', col2: '#fffbeb' },
  { nombre: 'Miguel Sánchez',     rol: 'Docente de Ed. Física',     hora: '06:50', fecha: 'Ayer', inicial: 'MS', col1: '#16a34a', col2: '#eaffea' },
];

function renderAccesos() {
  const grid = document.getElementById('accesos-grid');
  grid.innerHTML = accesos.map(a => `
    <div class="acceso-card">
      <div class="acceso-avatar" style="background:${a.col2}; color:${a.col1}">${a.inicial}</div>
      <div class="acceso-info">
        <div class="acceso-name">${a.nombre}</div>
        <div class="acceso-role">${a.rol}</div>
      </div>
      <div class="acceso-time">
        <div>${a.hora}</div>
        <div class="acceso-date">${a.fecha}</div>
      </div>
    </div>
  `).join('');
}

// ── DATOS DE NOVEDADES ──
const novedades = [
  {
    titulo: 'Reunión de Consejo Técnico Escolar',
    desc: 'Se realizará el próximo viernes 14 de marzo a las 9:00 hrs en el aula magna. Asistencia obligatoria para todo el personal docente.',
    tag: 'Evento', tagColor: '#1a3a5c', tagBg: '#e8f0ff',
    dot: '#1a3a5c', fecha: 'Hace 2 horas', autor: 'Dirección'
  },
  {
    titulo: 'Nuevo material didáctico disponible',
    desc: 'Se han subido los materiales del bimestre 3 para las materias de Ciencias y Matemáticas. Favor de revisar en la plataforma SEP.',
    tag: 'Académico', tagColor: '#059669', tagBg: '#e6f7f1',
    dot: '#059669', fecha: 'Hace 5 horas', autor: 'Coord. Académica'
  },
  {
    titulo: 'Mantenimiento del sistema el sábado',
    desc: 'El sistema estará fuera de servicio el sábado 15 de marzo de 22:00 a 02:00 hrs por actualización de infraestructura.',
    tag: 'Sistema', tagColor: '#d97706', tagBg: '#fffbeb',
    dot: '#d97706', fecha: 'Ayer 3:00 PM', autor: 'Administración TI'
  },
  {
    titulo: 'Resultados del concurso de matemáticas',
    desc: 'Felicitamos a los alumnos del 3er grado que representaron a la escuela. Obtuvieron el 2do lugar a nivel zona.',
    tag: 'Logro', tagColor: '#7c3aed', tagBg: '#f3eeff',
    dot: '#7c3aed', fecha: 'Hace 2 días', autor: 'Docente L. Ramírez'
  },
  {
    titulo: 'Actualización del calendario escolar',
    desc: 'La SEP ha modificado el calendario escolar 2024-2025. El período vacacional de Semana Santa inicia el 14 de abril.',
    tag: 'Aviso', tagColor: '#dc2626', tagBg: '#fff0f0',
    dot: '#dc2626', fecha: 'Hace 3 días', autor: 'Dirección'
  },
  {
    titulo: 'Taller de Tecnología Educativa',
    desc: 'Inscripciones abiertas para el taller "Herramientas digitales en el aula". Capacidad limitada a 20 docentes.',
    tag: 'Capacitación', tagColor: '#0284c7', tagBg: '#e0f4ff',
    dot: '#0284c7', fecha: 'Hace 4 días', autor: 'Coord. Tecnología'
  },
];

function renderNovedades() {
  const list = document.getElementById('novedades-list');
  list.innerHTML = novedades.map(n => `
    <div class="novedad-item">
      <div class="novedad-dot" style="background:${n.dot}"></div>
      <div class="novedad-content">
        <div class="novedad-title">${n.titulo}</div>
        <div class="novedad-desc">${n.desc}</div>
        <div class="novedad-meta">
          <span>🕐 ${n.fecha}</span>
          <span>👤 ${n.autor}</span>
          <span class="novedad-tag" style="background:${n.tagBg}; color:${n.tagColor}">${n.tag}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ── ANIMAR CONTADORES ──
function animateCounter(el, target) {
  let current = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 30);
}

// ── INICIALIZAR ──
document.addEventListener('DOMContentLoaded', () => {
  renderMaterias();
  renderAccesos();
  renderNovedades();

  // Animar contadores del dashboard
  document.querySelectorAll('[data-count]').forEach(el => {
    animateCounter(el, parseInt(el.dataset.count));
  });

  // Página inicial
  navigate('dashboard');
});

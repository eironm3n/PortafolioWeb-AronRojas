<script setup>
import { gsap } from 'gsap';
import { nextTick, onBeforeUnmount, ref } from 'vue';
import imgPowerBi from '/src/assets/proyectos/powerbi-videojuegos.webp';
import imgShortlink from '/src/assets/proyectos/shortlink-service.webp';

// origen: 'propio' (hecho por mí de punta a punta) o 'integrador' (integrador de la UTN, en equipo,
// que continúo de forma individual). proyectoTexto cambia el texto del botón cuando no es una demo.
const ETIQUETAS = { propio: 'Proyecto propio', integrador: 'Integrador UTN · continuación' };
const misProyectos = ref([
  {
    id: 6,
    categoria: 'Cloud y DevOps',
    titulo: 'shortlink-service — CI/CD y observabilidad end-to-end (2026)',
    descripcion: 'Servicio en FastAPI construido de punta a punta: contenedor multi-stage no-root, pipeline de CI/CD en GitHub Actions (ruff, mypy, pytest con 95% de cobertura, build, escaneo Trivy, smoke test y publicación en GHCR), observabilidad con Prometheus + Grafana (dashboard aprovisionado) e infraestructura como código con Terraform para AWS Lightsail.',
    stack: 'Python · FastAPI · Docker · GitHub Actions · Trivy · Prometheus · Grafana · Terraform · AWS',
    imagen: imgShortlink,
    proyectoLink: 'https://github.com/eironm3n/shortlink-service/actions',
    proyectoTexto: 'Ver pipeline de CI',
    githubLink: 'https://github.com/eironm3n/shortlink-service',
    origen: 'propio',
  },
  {
    id: 7,
    categoria: 'Desarrollo',
    titulo: 'OpenCaption Live — subtítulos en vivo (2026)',
    descripcion: 'Transcripción y traducción simultánea en tiempo real para conferencias, open source. Nació como propuesta para la Vibeathon de Nerdearla 2026; lo terminé después y lo publiqué como proyecto independiente. Ingesta de audio en vivo por WebSocket, múltiples sesiones concurrentes, exportación de subtítulos (SRT/VTT/texto) y overlay para OBS/vMix. Por defecto corre 100% local, sin API keys ni costo (Whisper + Argos Translate u Ollama); Gemini Live API como motor opcional.',
    stack: 'Python · FastAPI · WebSockets · Whisper · Argos/Ollama · Docker',
    proyectoLink: '',
    githubLink: 'https://github.com/eironm3n/vibeathon-live-captions',
    origen: 'propio',
  },
  {
    id: 4,
    categoria: 'Datos',
    titulo: 'Dashboard end-to-end — Histórico de Videojuegos (2025)',
    descripcion: 'Proyecto de datos completo: ETL y limpieza con Power Query, modelado en esquema estrella, métricas y KPIs con DAX, y un dashboard interactivo sobre ventas por género, plataforma, región y editor.',
    stack: 'Power BI · Power Query · DAX',
    imagen: imgPowerBi,
    proyectoLink: '',
    githubLink: 'https://github.com/eironm3n/Proyectos-Power-Bi/tree/main/Hist%C3%B3rico_videojuegos',
    origen: 'propio',
  },
  {
    id: 1,
    categoria: 'Desarrollo',
    titulo: 'Verdísimo — E-commerce fullstack (2025 – 2026)',
    descripcion: 'Tienda online con catálogo, categorías, carrito, usuarios con autenticación JWT y checkout con Mercado Pago. Parte del proyecto integrador del 4.º semestre (equipo Código Enigma, UTN FRSR, 2025), que continúo de forma individual: migración de Angular 19 a 21 (control flow y nuevo build system), dependencias sin vulnerabilidades conocidas y clave de firma JWT obligatoria en producción.',
    stack: 'Angular 21 · Nebular · Flask · SQLAlchemy · MySQL · JWT · Mercado Pago',
    proyectoLink: '',
    githubLink: 'https://github.com/eironm3n/integrador-4to-semestre-ecommerce',
    origen: 'integrador',
  },
  {
    id: 2,
    categoria: 'Desarrollo',
    titulo: 'Estacionamiento — API REST con Flask (2025)',
    descripcion: 'Sistema web para el cobro de estacionamiento por tiempo de permanencia. API REST en Flask con arquitectura en capas (controllers / models / repositories / services), persistencia con SQLAlchemy sobre SQLite y documentación con Swagger UI (Flask-RESTX). Toma como base el proyecto integrador del 3.º semestre (equipo Código Enigma, UTN FRSR, 2025), que continúo de forma individual: dependencias actualizadas sin vulnerabilidades conocidas y documentación técnica corregida.',
    stack: 'Python · Flask · Flask-RESTX · SQLAlchemy · SQLite · Swagger',
    proyectoLink: '',
    githubLink: 'https://github.com/eironm3n/integrador-3er-semestre-estacionamiento',
    origen: 'integrador',
  },
  {
    id: 3,
    categoria: 'Desarrollo',
    titulo: 'Ruleta del Casino — Java (2024)',
    descripcion: 'Juego de escritorio con ventanas de diálogo que simula una ruleta con apuestas a número (35:1), a color (1:1) y combinadas, validación de apuestas, RNG y gestión del saldo de fichas. Toma como base el proyecto integrador del 2.º semestre (equipo Código Enigma, UTN FRSR, 2024), que mantengo de forma individual con documentación propia.',
    stack: 'Java SE · Swing (JOptionPane) · Ant',
    proyectoLink: '',
    githubLink: 'https://github.com/eironm3n/integrador-2do-semestre-ruleta-java',
    origen: 'integrador',
  },
]);

// Filtro por origen con GSAP Flip (adaptado de "grilla-flip" de la caja de herramientas). Por
// categoría quedaban grupos de un solo proyecto; por origen se reparten parejo.
const FILTROS = [
  { id: 'todos', nombre: 'Todos' },
  { id: 'propio', nombre: 'Proyectos propios' },
  { id: 'integrador', nombre: 'Integradores UTN' },
];
const filtro = ref('todos');
const celdas = ref([]);
const galeria = ref(null);
const ctx = gsap.context(() => {});
// Flip se descarga recién al usar un filtro: no hace falta para la primera carga de la página.
let Flip;

async function cargarFlip() {
  if (!Flip) {
    ({ Flip } = await import('gsap/Flip'));
    gsap.registerPlugin(Flip);
  }
}

// Flip: 1) guarda posición y tamaño de cada tarjeta, 2) Vue cambia el filtro,
// 3) anima desde el estado guardado hasta el nuevo.
async function filtrar(origen) {
  if (origen === filtro.value) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    filtro.value = origen;
    return;
  }
  await cargarFlip();
  const estado = Flip.getState(celdas.value);
  const altoAntes = galeria.value.offsetHeight;
  filtro.value = origen;
  await nextTick();
  const altoDespues = galeria.value.offsetHeight;
  ctx.add(() => {
    // Durante el Flip las tarjetas quedan en absolute y la galería se colapsaría: se anima su alto.
    gsap.fromTo(galeria.value, { height: altoAntes }, { height: altoDespues, duration: 0.7, ease: 'power3.inOut', clearProps: 'height' });
    Flip.from(estado, {
      duration: 0.7,
      ease: 'power3.inOut',
      absolute: true, // las que salen no empujan al resto mientras se van
      stagger: 0.03,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.5 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.6, duration: 0.4 }),
    });
  });
}

onBeforeUnmount(() => ctx.revert());
</script>

<template>
  <div class="filtros" role="group" aria-label="Filtrar proyectos">
    <button v-for="f in FILTROS" :key="f.id" type="button" :aria-pressed="filtro === f.id" @click="filtrar(f.id)">{{ f.nombre }}</button>
  </div>
  <ul ref="galeria" class="galeria">
    <!-- Flip mueve la celda y v-aparecer anima la tarjeta: si fueran el mismo elemento, la transición CSS pelearía con GSAP. -->
    <li
      v-for="(proyecto, i) in misProyectos"
      v-show="filtro === 'todos' || proyecto.origen === filtro"
      :key="proyecto.id"
      ref="celdas"
      class="celda"
    >
      <article class="proyecto" v-aparecer="{ efecto: 'subir', retraso: (i % 3) * 120 }">
        <img v-if="proyecto.imagen" :src="proyecto.imagen" :alt="`Captura del proyecto ${proyecto.titulo}`">
        <!-- Sin captura: el nombre y la categoría (el stack ya está abajo, no se repite). -->
        <div v-else class="proyecto-sinimg" aria-hidden="true">
          <span class="sinimg-nombre">{{ proyecto.titulo.split(' — ')[0] }}</span>
          <span class="sinimg-categoria">{{ proyecto.categoria }}</span>
        </div>
        <div class="proyecto-info">
          <span class="badge" :class="`badge-${proyecto.origen}`">{{ ETIQUETAS[proyecto.origen] }}</span>
          <h3>{{ proyecto.titulo }}</h3>
          <p>{{ proyecto.descripcion }}</p>
          <p class="stack">{{ proyecto.stack }}</p>
          <div class="proyecto-links">
            <a v-if="proyecto.proyectoLink" :href="proyecto.proyectoLink" class="btn-ver-mas" target="_blank" rel="noopener noreferrer">{{ proyecto.proyectoTexto ?? 'Ver proyecto' }}</a>
            <a v-if="proyecto.githubLink" :href="proyecto.githubLink" class="github-link" target="_blank" rel="noopener noreferrer">Ver código en GitHub</a>
          </div>
        </div>
      </article>
    </li>
  </ul>
</template>

<style scoped>
.galeria {
  width: 100%;
  height: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding: 20px;
  justify-content: center;
  /* Quieto, como en Habilidades y Certificaciones: el movimiento distraía de las tarjetas. */
  background: var(--hoja-degrade);
}

.filtros {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 1rem;
}

.filtros > button {
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid var(--color-acento);
  background: transparent;
  color: var(--color-acento);
  font: inherit;
  cursor: pointer;
  transition: background-color 0.3s, color 0.3s;
}

.filtros > button:hover,
.filtros > button[aria-pressed='true'] {
  background: var(--color-acento);
  color: var(--color-sobre-acento);
}

.celda {
  display: flex;
  max-width: 300px;
  flex: 1 1 300px;
}

.proyecto {
  display: flex;
  flex-direction: column;
  width: 100%;
  border: 2px solid var(--hoja-tarjeta-borde);
  border-radius: 8px;
  overflow: hidden;
  background-color: var(--hoja-tarjeta);
}

.proyecto img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  display: block;
}

.proyecto-sinimg {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  align-items: center;
  justify-content: center;
  height: 160px;
  background: var(--hoja-miniatura);
  color: var(--hoja-miniatura-texto);
  padding: 0 1rem;
  text-align: center;
}

.sinimg-nombre {
  font-size: 1.45rem;
  font-weight: 700;
  line-height: 1.2;
}

.sinimg-categoria {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  opacity: 0.85;
}

/* Texto alineado a la izquierda: las descripciones son largas y centradas cuestan leerse. */
.proyecto-info {
  display: flex;
  flex-direction: column;
  flex: 1;
  align-items: flex-start;
  padding: 15px;
  text-align: left;
}

.badge {
  display: inline-block;
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 2px 8px;
  border-radius: 999px;
  margin-bottom: 8px;
}

/* Fondo propio en los dos temas: se leen igual sobre la tarjeta clara u oscura. */
.badge-propio { background: #cdeccd; color: #1b5e20; }
.badge-integrador { background: #dfe6f5; color: #23395d; }

.proyecto-info h3 {
  margin: 6px 0;
  font-size: 1.2em;
  color: var(--hoja-tarjeta-titulo);
}

.proyecto-info p {
  margin: 8px 0;
  font-size: 0.95em;
  color: var(--hoja-tarjeta-texto);
}

.stack {
  font-size: 0.85em !important;
  color: var(--hoja-stack) !important;
  font-weight: 600;
}

/* Los botones quedan abajo de todo, parejos entre tarjetas de distinto largo. */
.proyecto-links {
  display: flex;
  flex-direction: column;
  align-self: stretch;
  gap: 10px;
  margin-top: auto;
  padding-top: 20px;
  text-align: center;
}

.proyecto-links .btn-ver-mas {
  background-color: var(--hoja-boton);
  color: #fff;
  padding: 10px 15px;
  border-radius: 5px;
  text-decoration: none;
  transition: background-color 0.3s;
}

.proyecto-links .btn-ver-mas:hover {
  background-color: var(--hoja-boton-hover);
}

.proyecto-links .github-link {
  color: var(--hoja-tarjeta-titulo);
  text-decoration: none;
  font-size: 0.9em;
}

.proyecto-links .github-link:hover {
  text-decoration: underline;
}
</style>

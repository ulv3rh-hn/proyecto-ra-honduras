// js/components.js
import { obtenerCultura } from './culturas.js';
import { obtenerPais }    from './paises.js';

// ─────────────────────────────────────────────────────────────────
// Helpers HUD
// ─────────────────────────────────────────────────────────────────
function mostrarPanel(titulo, subtitulo, campo1, campo2, campo3) {
  const panel = document.getElementById('panel-detalle');
  if (!panel) return;
  document.getElementById('det-nombre').textContent     = titulo;
  document.getElementById('det-atraccion').textContent  = subtitulo;
  document.getElementById('det-cabecera').textContent   = campo1;
  document.getElementById('det-poblacion').textContent  = campo2;
  document.getElementById('det-dato').textContent       = campo3;
  panel.style.display = 'block';
  const scanning = document.getElementById('scanning-instruction');
  if (scanning) scanning.style.display = 'none';
}

function ocultarPanel() {
  const panel   = document.getElementById('panel-detalle');
  const scanning = document.getElementById('scanning-instruction');
  if (panel)   panel.style.display   = 'none';
  if (scanning) scanning.style.display = 'block';
}

// ─────────────────────────────────────────────────────────────────
// MAPA CULTURAS — mapa mesoamericano general (varios modelos)
// ─────────────────────────────────────────────────────────────────
AFRAME.registerComponent('mapa-culturas', {
  init: function () {
    this.el.addEventListener('targetFound', () => {
      mostrarPanel(
        '🏛️ Culturas Mesoamericanas',
        '✨ Las 7 civilizaciones más importantes',
        'México, Guatemala, Honduras',
        'Del 1500 a.C. al 1521 d.C.',
        'Toca cada modelo para más info'
      );
    });
    this.el.addEventListener('targetLost', ocultarPanel);
  }
});

// ─────────────────────────────────────────────────────────────────
// MAPA CULTURA — mapa individual de una cultura específica
// Uso: <a-entity mapa-cultura="culturaId: mexica">
// ─────────────────────────────────────────────────────────────────
AFRAME.registerComponent('mapa-cultura', {
  schema: { culturaId: { type: 'string' } },
  init: function () {
    const c = obtenerCultura(this.data.culturaId);
    this.el.addEventListener('targetFound', () => {
      if (c) {
        mostrarPanel(
          c.nombre,
          `✨ ${c.subtitulo || c.logros}`,
          c.asentamiento,
          c.periodo,
          c.datoInteres
        );
      }
    });
    this.el.addEventListener('targetLost', ocultarPanel);
  }
});

// ─────────────────────────────────────────────────────────────────
// MAPA CENTROAMÉRICA — mapa con banderas (Part 1)
// Muestra banderas de todos los países + panel general
// ─────────────────────────────────────────────────────────────────
AFRAME.registerComponent('mapa-centroamerica', {
  init: function () {
    this.el.addEventListener('targetFound', () => {
      mostrarPanel(
        '🌎 Centroamérica',
        '✨ Países y sus culturas mesoamericanas',
        'México · Guatemala · Honduras',
        'El Salvador · Nicaragua · Costa Rica',
        'Herencia maya y mesoamericana'
      );
    });
    this.el.addEventListener('targetLost', ocultarPanel);
  }
});

// ─────────────────────────────────────────────────────────────────
// VISTA DETALLE CULTURA — para scans individuales (opcional)
// ─────────────────────────────────────────────────────────────────
AFRAME.registerComponent('vista-cultura', {
  schema: { culturaId: { type: 'string' } },
  init: function () {
    const c = obtenerCultura(this.data.culturaId);
    this.el.addEventListener('targetFound', () => {
      if (c) {
        mostrarPanel(
          c.nombre,
          `✨ ${c.logros}`,
          c.asentamiento,
          c.periodo,
          c.datoInteres
        );
      }
    });
    this.el.addEventListener('targetLost', ocultarPanel);
  }
});

// ─────────────────────────────────────────────────────────────────
// VISTA DETALLE PAÍS — para scans individuales (opcional)
// ─────────────────────────────────────────────────────────────────
AFRAME.registerComponent('vista-pais', {
  schema: { paisId: { type: 'string' } },
  init: function () {
    const p = obtenerPais(this.data.paisId);
    this.el.addEventListener('targetFound', () => {
      if (p) {
        mostrarPanel(
          p.nombre,
          `✨ ${p.culturaAsociada}`,
          p.capital,
          '—',
          p.datoInteres
        );
      }
    });
    this.el.addEventListener('targetLost', ocultarPanel);
  }
});

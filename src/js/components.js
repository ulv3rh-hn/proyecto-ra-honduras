// js/components.js
import { obtenerCultura } from './culturas.js';

// ─────────────────────────────────────────────────────────────────
// TOUCH-ROTATE + PINCH-ZOOM — reutilizable en todas las culturas
// Uso: <a-entity touch-rotate="baseScale: 0.08">
// ─────────────────────────────────────────────────────────────────
AFRAME.registerComponent('touch-rotate', {
  schema: {
    baseScale: { type: 'number', default: 0.08 },
    minScale:  { type: 'number', default: 0.02 },
    maxScale:  { type: 'number', default: 0.5  },
  },
  init: function () {
    this.startX       = 0;
    this.startY       = 0;
    this.rotX         = 0;
    this.rotY         = 0;
    this.currentScale = this.data.baseScale;
    this.lastPinchDist = null;

    const getScale = () => {
      const s = this.el.getAttribute('scale');
      return s ? s.x : this.data.baseScale;
    };

    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        this.startX = e.touches[0].clientX;
        this.startY = e.touches[0].clientY;
        this.lastPinchDist = null;
      } else if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        this.lastPinchDist = Math.hypot(dx, dy);
        this.currentScale = getScale();
      }
    };

    const onTouchMove = (e) => {
      if (e.touches.length === 1 && this.lastPinchDist === null) {
        const dx = e.touches[0].clientX - this.startX;
        const dy = e.touches[0].clientY - this.startY;
        this.startX = e.touches[0].clientX;
        this.startY = e.touches[0].clientY;
        this.rotY += dx * 0.4;
        this.rotX += dy * 0.4;
        this.rotX = Math.max(-80, Math.min(80, this.rotX));
        this.el.setAttribute('rotation', `${this.rotX} ${this.rotY} 0`);
      } else if (e.touches.length === 2 && this.lastPinchDist !== null) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist   = Math.hypot(dx, dy);
        const factor = dist / this.lastPinchDist;
        this.lastPinchDist = dist;
        this.currentScale = Math.max(
          this.data.minScale,
          Math.min(this.data.maxScale, this.currentScale * factor)
        );
        this.el.setAttribute('scale',
          `${this.currentScale} ${this.currentScale} ${this.currentScale}`
        );
      }
    };

    const onTouchEnd = (e) => {
      if (e.touches.length < 2) this.lastPinchDist = null;
    };

    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchmove',  onTouchMove,  { passive: true });
    document.addEventListener('touchend',   onTouchEnd,   { passive: true });

    this.remove = function () {
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchmove',  onTouchMove);
      document.removeEventListener('touchend',   onTouchEnd);
    };
  },
});

// ─────────────────────────────────────────────────────────────────
// MAPA-CULTURA — panel animado con historia + info del artefacto
// Uso: <a-entity mapa-cultura="culturaId: olmeca">
// ─────────────────────────────────────────────────────────────────
AFRAME.registerComponent('mapa-cultura', {
  schema: { culturaId: { type: 'string' } },
  init: function () {
    const c = obtenerCultura(this.data.culturaId);
    if (!c) return;

    const panel    = document.getElementById('panel-detalle');
    const scanMsg  = document.getElementById('scanning-instruction');
    const hint     = document.getElementById('gesture-hint');

    // 8th Wall / xrextras events (xrextrasfound / xrextraslost)
    this.el.addEventListener('xrextrasfound', () => {
      const elArtefacto = document.getElementById('det-artefacto');
      const elMeta      = document.getElementById('det-meta');
      const elDato      = document.getElementById('det-dato');

      if (elArtefacto) elArtefacto.textContent = c.artefacto;
      if (elMeta)      elMeta.textContent      = `${c.nombre}  ·  ${c.periodo}`;
      if (elDato)      elDato.textContent      = c.datoInteres;

      if (panel)   panel.style.display = 'block';
      if (scanMsg) scanMsg.style.display = 'none';
      if (hint)    hint.style.display = 'block';
    });

    this.el.addEventListener('xrextraslost', () => {
      if (panel)   panel.style.display = 'none';
      if (scanMsg) scanMsg.style.display = 'block';
      if (hint)    hint.style.display = 'none';
    });
  },
});

// ─────────────────────────────────────────────────────────────────
// MAPA CULTURAS — mapa mesoamericano general (varios modelos)
// ─────────────────────────────────────────────────────────────────
AFRAME.registerComponent('mapa-culturas', {
  init: function () {
    const panel   = document.getElementById('panel-detalle');
    const scanMsg = document.getElementById('scanning-instruction');

    this.el.addEventListener('xrextrasfound', () => {
      if (panel)   panel.classList.add('visible');
      if (scanMsg) scanMsg.style.display = 'none';
    });
    this.el.addEventListener('xrextraslost', () => {
      if (panel)   panel.classList.remove('visible');
      if (scanMsg) scanMsg.style.display = 'block';
    });
  },
});

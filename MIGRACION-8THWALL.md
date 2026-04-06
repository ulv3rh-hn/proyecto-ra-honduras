# Migración MindAR → 8th Wall (Open Source)

> Rama de trabajo: `v3-8thwall-migration`
> Estado: ⏸️ En pausa — esperando archivos binarios del engine

---

## Contexto

El proyecto usa actualmente **MindAR.js + A-Frame** para image tracking AR.
El requisito universitario es usar **8th Wall**.

8th Wall era una plataforma hosteada (con API key), pero **se apagó el 28 de febrero de 2026**.
Ahora es 100% open source y self-hosted en → **https://8thwall.org**

- Sin API key requerida
- Sin cuenta requerida
- Licencia MIT para la mayoría de módulos
- El engine binary (SLAM) es gratuito con licencia comercial limitada

---

## Diferencias técnicas clave

### Scripts

| MindAR (actual) | 8th Wall (nuevo) |
|-----------------|------------------|
| `external/aframe.min.js` | `external/8frame.min.js` |
| `external/mindar-image-aframe.prod.js` | `external/xrextras.js` |
| _(nada)_ | `external/xr.js` ← engine principal |

### A-Scene

```html
<!-- MindAR (actual) -->
<a-scene mindar-image="imageTargetSrc: assets/mind/cultura_azteca.mind">

<!-- 8th Wall (nuevo) -->
<a-scene xrweb="disableWorldTracking: true" xrextras-loading xrextras-runtime-error>
```

### Image Target entity

```html
<!-- MindAR (actual) -->
<a-entity mindar-image-target="targetIndex: 0" mapa-cultura="culturaId: azteca">

<!-- 8th Wall (nuevo) -->
<xrextras-named-image-target name="cultura-azteca" mapa-cultura="culturaId: azteca">
```

### Archivos de imagen target

| MindAR | 8th Wall |
|--------|----------|
| `.mind` compilado con MindAR Compiler | `.fset / .fset3 / .iset` compilado con `image-target-cli` |
| Referenciado por `targetIndex: 0` | Referenciado por `name: "cultura-azteca"` |

### Eventos en components.js

```js
// MindAR (actual)
this.el.addEventListener('targetFound', () => { ... });
this.el.addEventListener('targetLost',  () => { ... });

// 8th Wall (nuevo) — mismos nombres de evento, compatible
this.el.addEventListener('targetFound', () => { ... });
this.el.addEventListener('targetLost',  () => { ... });
```
> ✅ Los eventos `targetFound` / `targetLost` son iguales en ambos — `components.js` cambia poco.

---

## Plan de migración paso a paso

### PASO 1 — Descargar binarios (MANUAL — lo hace el usuario)

- [ ] Ir a **https://8thwall.org/downloads**
- [ ] Descargar `xr-standalone.zip`
- [ ] Extraer y copiar a `src/external/`:
  - `xr.js` ← engine principal
  - `xr.wasm` (si viene separado)
- [ ] Descargar `8frame.min.js` (fork A-Frame de 8th Wall) del mismo sitio
- [ ] Descargar `xrextras.js` del repo → https://github.com/8thwall/8thwall/tree/main/packages/xrextras

### PASO 2 — Compilar Image Targets (MANUAL — lo hace el usuario)

- [ ] Instalar `image-target-cli`:
  ```bash
  npm install -g @8thwall/image-target-cli
  ```
- [ ] Compilar cada imagen (una por cultura):
  ```bash
  image-target-cli --input imagen_azteca.jpg --name cultura-azteca
  image-target-cli --input imagen_olmeca.jpg --name cultura-olmeca
  image-target-cli --input imagen_maya.jpg --name cultura-maya
  image-target-cli --input imagen_teotihuacana.jpg --name cultura-teotihuacana
  image-target-cli --input imagen_zapoteca.jpg --name cultura-zapoteca
  image-target-cli --input imagen_tolteca.jpg --name cultura-tolteca
  image-target-cli --input imagen_mixteca.jpg --name cultura-mixteca
  ```
- [ ] Colocar los archivos `.fset / .fset3 / .iset` generados en `src/assets/targets/`

### PASO 3 — Actualizar webpack.config.js (Claude lo hace)

- [ ] Agregar `src/external/xr.js`, `8frame.min.js`, `xrextras.js` como assets copiados
- [ ] Actualizar `CopyWebpackPlugin` para incluir `src/assets/targets/`

### PASO 4 — Actualizar los 7 HTML (Claude lo hace)

Para cada página (`azteca.html`, `olmeca.html`, `maya.html`, `teotihuacana.html`, `zapoteca.html`, `tolteca.html`, `mixteca.html`):

- [ ] Reemplazar scripts de MindAR por scripts de 8th Wall
- [ ] Cambiar `<a-scene mindar-image="...">` → `<a-scene xrweb="disableWorldTracking: true" ...>`
- [ ] Cambiar `<a-entity mindar-image-target="targetIndex: 0">` → `<xrextras-named-image-target name="cultura-X">`
- [ ] Eliminar el atributo `mapa-cultura` del mindar-target y ponerlo en el nuevo tag

### PASO 5 — Actualizar components.js (Claude lo hace)

- [ ] En el componente `mapa-cultura`: cambiar el `this.el` para que apunte al `xrextras-named-image-target` padre
- [ ] Verificar que `targetFound` / `targetLost` siguen funcionando igual
- [ ] Eliminar registro del componente `touch-rotate` si ya no es necesario cambio (probablemente igual)

### PASO 6 — Build y prueba

- [ ] `npm run build`
- [ ] Probar en celular vía WiFi local (`192.168.x.x:8080`)
- [ ] Verificar que el panel bottom-sheet aparece al detectar el target
- [ ] Verificar touch-rotate y pinch-zoom funcionan
- [ ] Commit final en `v3-8thwall-migration`

---

## Estado actual de los archivos

| Archivo | Estado |
|---------|--------|
| `src/js/culturas.js` | ✅ Listo — tiene `artefacto` y `descripcionArtefacto` para las 7 culturas |
| `src/js/components.js` | ✅ Listo (MindAR) — necesita ajuste menor para 8th Wall (Paso 5) |
| `src/css/estilos.css` | ✅ Listo — panel bottom-sheet, no cambia |
| `src/azteca.html` | ✅ v2 lista — pendiente migración a 8th Wall (Paso 4) |
| `src/olmeca.html` | ✅ v2 lista — pendiente migración a 8th Wall (Paso 4) |
| `src/maya.html` | ✅ v2 lista — pendiente migración a 8th Wall (Paso 4) |
| `src/teotihuacana.html` | ✅ v2 lista — pendiente migración a 8th Wall (Paso 4) |
| `src/zapoteca.html` | ✅ v2 lista — pendiente migración a 8th Wall (Paso 4) |
| `src/tolteca.html` | ✅ v2 lista — pendiente migración a 8th Wall (Paso 4) |
| `src/mixteca.html` | ✅ v2 lista — pendiente migración a 8th Wall (Paso 4) |
| `src/external/xr.js` | ❌ Falta descargar (Paso 1) |
| `src/external/8frame.min.js` | ❌ Falta descargar (Paso 1) |
| `src/external/xrextras.js` | ❌ Falta descargar (Paso 1) |
| `src/assets/targets/` | ❌ Falta compilar con image-target-cli (Paso 2) |

---

## Recursos

- Sitio oficial: https://8thwall.org
- Descargas engine: https://8thwall.org/downloads
- Repo principal: https://github.com/8thwall/8thwall
- Guía migración self-hosted: https://8thwall.org/docs?site_path=docs%2Fmigration%2Fself-hosted%2F
- Ejemplos A-Frame: https://github.com/8thwall/web/tree/master/examples/aframe
- Art Gallery example (referencia para el panel): https://github.com/8thwall/web/tree/master/examples/aframe/artgallery

---

## Notas importantes

- El CDN antiguo `cdn.8thwall.com` está **muerto** — no usar
- `apps.8thwall.com/xrweb?appKey=...` está **muerto** — no usar
- Los eventos `targetFound` / `targetLost` son **compatibles** entre MindAR y 8th Wall
- El panel CSS (bottom-sheet) **no cambia** — solo cambia la capa AR
- Los modelos `.glb` **no cambian** — siguen en `src/assets/Modelos-3d/`
- Requiere **HTTPS** para acceso a cámara (igual que MindAR)

# Proyecto AR — Mesoamérica en Realidad Aumentada

Proyecto universitario de Realidad Aumentada (UTH — Computación Gráfica y Visual).
Usa **MindAR.js** + **A-Frame** para mostrar modelos 3D sobre mapas impresos.

---

## Stack técnico

| Herramienta | Rol |
|---|---|
| MindAR.js | Image tracking (detección de marcadores) |
| A-Frame 1.4 | Renderizado 3D / WebXR |
| Webpack 5 | Bundler (con `minimize: false` — crítico) |
| http-server | Servidor estático para `dist/` |

## Estructura de archivos

```
src/
├── index.html          # Menú principal (landing page)
├── centroamerica.html  # Parte 1: mapa con banderas de Centroamérica
├── culturas.html       # Parte 2: selector de las 7 culturas (menú)
├── azteca.html         # AR — Cultura Mexica/Azteca
├── olmeca.html         # AR — Cultura Olmeca
├── assets/
│   ├── mapa_mesoamerica.png / .mind   # Mapa general
│   ├── zona_cultura_azteca.mind
│   ├── mapa_cultural_olmeca.mind
│   ├── Modelos-3d/
│   │   ├── flag/                      # Banderas de países (.glb)
│   │   ├── altar_cosmico_mexica.glb
│   │   ├── cabeza_olmeca_3d_scan.glb
│   │   ├── chichen_itza_pyramid_3d_reconstruction.glb
│   │   ├── mascara_teotihuacana.glb
│   │   ├── zapotec_funerary_urn_600-900_ce.glb
│   │   ├── atlante_de_tula.glb
│   │   └── yaxchilan_lintel_25.glb
│   └── videos/
├── js/
│   ├── components.js   # Componentes A-Frame (mapa-cultura, mapa-centroamerica, etc.)
│   ├── culturas.js     # Datos de las 7 culturas mesoamericanas
│   └── paises.js       # Datos de países de Centroamérica
└── css/
    └── estilos.css
config/
├── webpack.config.js   # optimization: { minimize: false } — NO cambiar
└── entry-plugin.js     # Genera entry.js virtual con todos los src/js/*.js
external/
├── aframe.min.js               # A-Frame 1.4.0 (local)
└── mindar-image-aframe.prod.js # MindAR (local, NO re-minificar)
dist/                   # Output del build — servir con http-server
```

---

## Comandos

```bash
# Build
npm run build

# Servidor (puerto 8080)
node C:/Users/Cruzadi1/AppData/Roaming/npm/node_modules/http-server/bin/http-server dist -p 8080 -c-1 --cors

# Acceso desde móvil (misma red WiFi)
http://192.168.1.13:8080
```

---

## Páginas

### `index.html` — Menú principal
Pantalla de bienvenida con dos tarjetas de navegación.

### `centroamerica.html` — Centroamérica y sus Culturas
- **Marcador**: `mapa_mesoamerica.png` → `mapa_mesoamerica.mind`
- **Contenido**: banderas 3D de México, Guatemala, Honduras, El Salvador, Nicaragua, Costa Rica
- **Animación**: ondeo suave (±20° en Y, `easeInOutSine`)
- **Componente A-Frame**: `mapa-centroamerica`

### `culturas.html` — Selector de culturas (menú)
- Lista las 7 culturas con estado (Listo / Pronto)
- Enlaza a cada página AR individual

### `azteca.html` — Cultura Mexica (Azteca)
- **Marcador**: `zona_cultura_azteca.mind`
- **Modelo**: `altar_cosmico_mexica.glb` · escala `0.14928` · etiqueta dorada
- **Componente A-Frame**: `mapa-cultura="culturaId: mexica"`

### `olmeca.html` — Cultura Olmeca
- **Marcador**: `mapa_cultural_olmeca.mind`
- **Modelo**: `cabeza_olmeca_3d_scan.glb` · escala `0.08` · etiqueta naranja
- **Componente A-Frame**: `mapa-cultura="culturaId: olmeca"`

---

## Culturas implementadas

| Cultura | Mapa .mind | Modelo .glb | Estado |
|---|---|---|---|
| Mexica (Azteca) | `zona_cultura_azteca.mind` | `altar_cosmico_mexica.glb` | ✅ Listo |
| Olmeca | `mapa_cultural_olmeca.mind` | `cabeza_olmeca_3d_scan.glb` | ✅ Listo |
| Maya | pendiente | `chichen_itza_pyramid_3d_reconstruction.glb` | 🔲 Pendiente |
| Teotihuacana | pendiente | `mascara_teotihuacana.glb` | 🔲 Pendiente |
| Zapoteca | pendiente | `zapotec_funerary_urn_600-900_ce.glb` | 🔲 Pendiente |
| Tolteca | pendiente | `atlante_de_tula.glb` | 🔲 Pendiente |
| Mixteca | pendiente | `yaxchilan_lintel_25.glb` | 🔲 Pendiente |

---

## Reglas importantes

1. **NUNCA activar `minimize: true`** en webpack — corrompe `mindar-image-aframe.prod.js`
2. Los archivos `.mind` se compilan en: https://hiukim.github.io/mind-ar-js-doc/tools/compile
3. Imágenes ricas en textura (fotos, mapas detallados) funcionan mejor que SVGs planos como marcadores
4. Cada cultura usa su **propio archivo `.mind`** — no un multi-target
5. El servidor debe ser `http-server` (no webpack-dev-server) para mayor estabilidad

---

## Componentes A-Frame registrados (`src/js/components.js`)

| Componente | Uso |
|---|---|
| `mapa-centroamerica` | Target del mapa general → muestra panel de bienvenida |
| `mapa-culturas` | Target multi-cultura → panel general |
| `mapa-cultura="culturaId: X"` | Target individual de cultura → panel con datos específicos |
| `vista-cultura="culturaId: X"` | Para targets individuales opcionales |
| `vista-pais="paisId: X"` | Para targets individuales de país |

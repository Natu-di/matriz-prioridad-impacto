# Matriz de Prioridad × Impacto

Dashboard interactivo para visualizar y priorizar iniciativas de e-commerce según su **prioridad** (eje Y) e **impacto esperado** (eje X, medido por cantidad de tags de impacto).

## Cómo abrir el dashboard

Es una single-page application 100% estática. Hay dos formas de abrirla:

### Opción 1 — Abrir directamente
Doble click sobre `index.html` para abrirlo en el navegador.

### Opción 2 — Servidor local (recomendado)
Desde la carpeta del proyecto:

```powershell
# Con Python 3
python -m http.server 8000

# O con Node
npx serve .
```

Luego abrí http://localhost:8000 en el navegador.

## Estructura

```
matriz-prioridad-impacto/
├── index.html       # Estructura del dashboard
├── styles.css       # Diseño y paleta corporativa
├── script.js        # Lógica de matriz, modal y tooltip
├── data.js          # Dataset de iniciativas
└── assets/
    └── logo.png     # Logo en el header
```

## Cómo editar las iniciativas

Editá `data.js`. Cada iniciativa tiene:

- `nombre`: texto que se muestra en la card
- `prioridad`: `"Urgente" | "Alta" | "Normal" | "Baja"` (determina fila y color)
- `tags`: array de strings de impacto (la cantidad determina la columna, de 1 a 10)
- `detalle`: objeto con KPIs y sus rangos de mejora (se muestra en el modal)

Al guardar y refrescar, la matriz se reconstruye sola.

## Interacción

- **Hover** en una card → tooltip con cantidad de tags y resumen
- **Click** en una card → modal con detalle completo (tags + KPIs)
- **ESC** o click fuera → cierra el modal
- Navegación por teclado: las cards son botones focusables

## Paleta

| Token | Valor | Uso |
|---|---|---|
| Primario | `#663EDD` | Urgente, acentos |
| Secundario | `#3E63DD` | Alta |
| Lila | `#DAD6F2` | Normal, fondos suaves |
| Blanco | `#FFFFFF` | Baja, base |

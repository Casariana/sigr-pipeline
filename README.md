# SIGR — Pipeline CI/CD

Sistema Integral de Gestión de Restaurante. Proyecto integrador Unidad 3, Actividad 2 — Gestión del Software.

> Este directorio es el **repositorio técnico** que se sube a GitHub. La documentación del curso (guía, rúbrica, planeación) está en la carpeta padre `PIPELINE/`.

## Módulos

| Módulo | Descripción |
|--------|-------------|
| `auth` | Autenticación y permisos por rol |
| `reservas` | Reservas y disponibilidad de mesas |
| `pedidos` | Gestión de pedidos y confirmaciones |
| `reportes` | Ventas diarias y resumen operativo |

## Pipeline CI/CD

```
Build → Test → Validate → Deploy (staging)
```

| Etapa | Herramienta | Acción |
|-------|-------------|--------|
| Build | Node.js + script propio | Validar sintaxis, generar `dist/` |
| Test | Jest | Pruebas unitarias con cobertura |
| Validate | ESLint + npm audit | Calidad y seguridad |
| Deploy | Script + Docker | Staging simulado |

Configuración: [`.github/workflows/pipeline.yml`](.github/workflows/pipeline.yml)

## Uso local

```bash
npm install
npm run build      # Construcción
npm test           # Pruebas
npm run lint       # Análisis estático
npm run audit      # Escaneo de vulnerabilidades
npm run deploy:staging  # Deploy simulado (requiere build previo)
```

## Simular fallo del pipeline

Para documentar un fallo intencional en el PDF:

1. Modificar un test para que falle (ej. cambiar `toBe(true)` por `toBe(false)`).
2. Ejecutar `npm test` — debe fallar.
3. Restaurar el test y verificar que pasa.

## Estructura

```
├── .github/workflows/pipeline.yml
├── src/           # Código fuente
├── tests/         # Pruebas unitarias
├── scripts/       # Build y deploy
├── Dockerfile
└── dist/          # Artefactos generados (build)
```

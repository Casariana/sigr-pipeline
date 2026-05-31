# Validación de requisitos no funcionales (RNF)

Documento técnico del pipeline SIGR. Resume cómo se validan calidad, seguridad y disponibilidad en CI/CD.

## Seguridad

| Técnica | Herramienta | Etapa | Qué valida |
|---------|-------------|-------|------------|
| Escaneo de dependencias | `npm audit --audit-level=high` | Validate | Vulnerabilidades conocidas en paquetes npm |
| Control de acceso | Módulo `auth` + tests | Test | Login y permisos por rol (admin, mesero, cliente) |
| Imagen aislada | Docker (Alpine) | Deploy | Empaquetado reproducible sin dependencias del host |

**Comportamiento:** Si `npm audit` detecta vulnerabilidades de nivel high o critical, el job **Validate** falla y **Deploy** no se ejecuta.

## Calidad (mantenibilidad y confiabilidad)

| Técnica | Herramienta | Etapa | Qué valida |
|---------|-------------|-------|------------|
| Análisis estático | ESLint | Validate | Estilo, errores comunes y código no usado |
| Pruebas unitarias | Jest + cobertura | Test | Lógica de auth, reservas, pedidos y reportes |
| Validación de sintaxis | `node --check` | Build | Código ejecutable antes de empaquetar |

**Comportamiento:** 11 tests deben pasar. Cobertura reportada como artefacto `coverage` en GitHub Actions.

## Disponibilidad (entrega confiable)

| Técnica | Implementación | Etapa | Qué valida |
|---------|----------------|-------|------------|
| Pipeline secuencial | `needs:` entre jobs | Global | No se despliega código que no pasó build, test y validate |
| Entorno staging | Deploy simulado + Docker | Deploy | Artefactos listos antes de producción |
| Trazabilidad | Git + artefactos (`dist`, `deploy-log`) | Build / Deploy | Qué versión se desplegó y cuándo |

**Comportamiento:** Deploy solo corre en push a `main` tras éxito de las etapas anteriores.

## Resumen por etapa

```
Build    → integridad del código (sintaxis + artefactos)
Test     → funcionalidad correcta (Jest)
Validate → calidad (ESLint) + seguridad (npm audit)
Deploy   → disponibilidad controlada (staging + Docker)
```

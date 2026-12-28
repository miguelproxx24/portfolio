# Registro de Decisiones de Arquitectura (ADRs)

## ADR-001: Sitio estático puro sin bundler
- **Estado:** Aceptado
- **Decisión:** Mantener HTML5, CSS3 y JavaScript puro sin frameworks ni proceso de build.
- **Motivo:** Máxima simplicidad de mantenimiento, carga instantánea y portabilidad total.

## ADR-002: Exclusión de `.env.example` y `.nojekyll`
- **Estado:** Aceptado
- **Decisión:** No incluir `.env.example` (el proyecto no consume variables de entorno) ni `.nojekyll` (no se utiliza GitHub Pages).
- **Motivo:** Evitar archivos innecesarios o que sugieran despliegues automáticos no autorizados.

## ADR-003: Repositorio público únicamente para código y documentación
- **Estado:** Aceptado
- **Decisión:** No activar GitHub Pages ni GitHub Actions. Producción permanece en `https://www.miguelromero.site/`.
- **Motivo:** Cumplir el requisito de aislamiento entre documentación en GitHub e infraestructura externa.

## ADR-004: Conservación intacta del proyecto original
- **Estado:** Aceptado
- **Decisión:** Trabajar exclusivamente en la copia `C:\Users\PC\Downloads\portfolio-github`.
- **Motivo:** Preservar `C:\Users\PC\Downloads\portfolio` sin modificaciones.

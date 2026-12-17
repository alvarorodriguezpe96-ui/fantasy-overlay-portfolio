# Fantasy Overlay · Portafolio creativo y técnico

**Álvaro Rodríguez · Producto deportivo digital · Desarrollo asistido por IA generativa**

Fantasy Overlay nace de una pregunta: ¿cómo puede un aficionado seguir su enfrentamiento fantasy sin dejar de ver el partido? El proyecto explora un marcador dinámico, legible a distancia y adaptable a Apple TV e iPad.

- **[Demostración interactiva](https://alvarorodriguezpe96-ui.github.io/fantasy-overlay-portfolio/)** — reproducción web de la experiencia con datos 100 % ficticios.
- [Vista de marcador y código de la demostración](index.html).
- [Lógica de datos](score-core.mjs) y [pruebas](score-core.test.mjs).

> Este repositorio es un escaparate independiente. No es el código de producción, no se conecta a cuentas o ligas reales y no reproduce retransmisiones. La demostración web es una adaptación conceptual; no emula el Picture in Picture nativo.

## Experiencia

![Marcador grande de iPad en modo demo](assets/ipad-scoreboard.png)

El diseño prioriza las puntuaciones, la proyección y el progreso de los jugadores. Los números mostrados son sintéticos, no pronósticos de IA.

![Comparación de vistas PiP de Apple TV en modo demo](assets/tvos-pip.png)

Dos diseños de marcador permiten elegir la densidad de información. En el producto nativo, la ventana PiP y su posición dependen del sistema operativo; la convivencia con otras aplicaciones requiere pruebas específicas por dispositivo.

## Del concepto a la entrega

| Etapa | Trabajo |
| --- | --- |
| Concepto | Identificar la fricción del aficionado que alterna entre el partido y las estadísticas fantasy. |
| Diseño | Jerarquía visual, legibilidad a distancia, variantes de marcador y navegación adaptada al dispositivo. |
| Desarrollo | Prototipar vistas, contratos de datos y un flujo que genera un marcador dinámico mediante HLS. |
| Validación | Contratos, actualizaciones, cambios de estado, fallos y recuperación; pruebas de interfaz y compilaciones internas. |
| Entrega | Distribución interna documentada mediante TestFlight; experimentación física reportada en iPad y Apple TV con límites por versión. |

## IA generativa y contribución humana

La IA generativa se utilizó como herramienta de ideación, exploración de interfaz, generación y refactorización de código, pruebas y documentación. Como propietario del proyecto, mi aportación se centró en la identificación del problema, la definición de experiencia y alcance, la priorización de requisitos, la dirección de las iteraciones y la evaluación de los resultados.

**La IA asistió la creación, no reemplazó la decisión humana.** Los datos de la demostración no son predicciones de IA ni datos deportivos reales.

## Arquitectura conceptual del producto

```mermaid
flowchart LR
    A[Datos simulados en modo demo] --> B[Contrato de enfrentamiento]
    B --> C[Render del marcador]
    C --> D[FFmpeg y HLS]
    D --> E[Apple TV / React Native TV y AVKit]
    D --> F[iPad / SwiftUI y AVKit]
```

En el producto original se han probado los contratos de datos y la transmisión HLS dinámica, incluyendo recuperación tras interrupciones. Las pruebas automáticas y las distribuciones internas no equivalen a una validación universal de PiP ni a una publicación comercial en App Store.

## Código disponible en este escaparate

Se incluye una versión autónoma y adaptada del modelo de marcador sintético y la lógica del equipo en ventaja del proyecto, junto con una interfaz web creada para explicar el producto. No contiene ningún endpoint operativo, identificador de cuenta, clave, configuración de firma, workflow de producción ni historial privado.

```bash
node --test score-core.test.mjs
python -m http.server 8000
```

Abrir `http://localhost:8000`. No se necesitan dependencias npm ni servicios externos. Los archivos se presentan con fines de portafolio; no se ha añadido una licencia de software libre.

---

Proyecto independiente, sin afiliación a las plataformas o ligas mencionadas. Las capturas corresponden al modo ficticio de Fantasy Overlay.

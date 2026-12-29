# umh8258 · Gestión de grandes volúmenes de datos

Laboratorios interactivos de apoyo a **Gestión de grandes volúmenes de datos** (UMH 8258, obligatoria, 4,5 ECTS), Máster Universitario en Estadística Computacional y Ciencia de Datos para la Toma de Decisiones, Universidad Miguel Hernández de Elche. Un solo fichero (`index.html`): funciona en el navegador, sin cuenta, sin servidor y sin clave de IA.

**Usar la app:** https://campusia-mastercienciadatos.github.io/umh8258/

**Idiomas:** español (por defecto), inglés y portugués (`?lang=en`, `?lang=pt`). Un laboratorio se abre con `?lab=<id>` (`acid`, `filas`, `cubo`, `quorum`, `reparto`, `docu`, `deriva`, `abiertos`).

> *English summary.* Eight database labs: interleave two transactions, compare rows and columns, turn a sales cube, switch off replicas, share keys among nodes, embed or separate documents, catch a change in a stream and join two open sources that do not match. First you predict, then you check, and then you practise with challenges marked by code. Works without an AI key.

## Qué hace

Cada laboratorio sigue el ciclo **predice** (pre-test; el simulador está bloqueado hasta entonces) → **experimenta** (con desafíos que comprueba el código) → **explica** → **practica** (retos generados y corregidos por código). El **simulacro** mezcla retos de todos los laboratorios.

| Laboratorio | Qué se hace | Retos de práctica | Desafíos |
|---|---|---|---|
| Dos cajeros a la vez | Decide el orden de los pasos y mira si desaparece dinero. | 4 tipos | 3 |
| Filas o columnas | Los mismos datos, guardados de dos maneras, y cuánto hay que leer. | 4 tipos | 3 |
| Gira el cubo de ventas | Resume, detalla y filtra hasta encontrar lo que el total esconde. | 4 tipos | 3 |
| ¿Te leen lo último? | Escribe, lee y apaga réplicas para ver cuándo sale un dato viejo. | 4 tipos | 3 |
| Llega un nodo nuevo | Cuenta cuántas claves se mudan según cómo las repartas. | 4 tipos | 3 |
| Anidar o separar | Elige la forma del documento según lo que se lee y lo que cambia. | 4 tipos | 3 |
| Algo ha cambiado | Ajusta una alarma que vigila un sensor sin asustar a nadie. | 4 tipos | 3 |
| Dos fuentes que no encajan | Arregla claves, comas y duplicados hasta que se puedan unir. | 4 tipos | 3 |

Además: ruta adaptativa explicada (BKT con olvido), repaso espaciado e intercalado (Leitner), progreso con ganancia de Hake, código equivalente en Python o R, panel del profesorado (`labs.json` validado y análisis de registros anónimos) y ejemplo de demostración.

## Relación con la guía docente

Los resultados de aprendizaje se copian literalmente de la guía de la UMH (validada el 29/06/2026, curso 2026-27); la traducción al portugués es del equipo. **Los temas, textos, retos, pistas y parámetros son propuestas pendientes de revisión por el profesorado**, y la app lo indica en pantalla.

- La guía tiene nueve resultados de aprendizaje y cuatro unidades; la última reúne dos asuntos distintos, los flujos de datos y los datos abiertos. La app dedica dos laboratorios a cada unidad.
- El examen es un test (50 %) en el que cada error resta 1/(n − 1). Los retos de la app no restan: sirven para practicar antes.
- El portafolio pesa un 40 %, pero la guía no detalla cuántas prácticas hay ni con qué criterios se valoran.
- La asistencia a tres seminarios (10 %) no se vincula a ningún resultado de aprendizaje.
- Cuatro de los nueve resultados empiezan por «conocer», que no es observable; la app los concreta en acciones que se pueden comprobar.
- La bibliografía recoge un solo libro, de analítica de negocio en general.

## Límites

- No se conecta a ninguna base de datos ni descarga datos abiertos reales: son simulaciones en el navegador.
- Los costes cuentan páginas o accesos con reglas sencillas; un sistema real tiene cachés, índices y redes.
- No enseña a instalar ni administrar un producto concreto.
- El detector de cambios es deliberadamente simple; hay métodos mejores en la bibliografía.
- La detección de conceptos busca palabras; no evalúa si el razonamiento es correcto. El filtro del tutor reduce, no elimina, el riesgo de que revele la respuesta.
- No se ha probado con una clave de IA real ni con estudiantes: no hay datos sobre su efecto en el aprendizaje.

## IA y privacidad

La IA es opcional. Con la clave propia del estudiante (OpenAI, Google Gemini o Anthropic Claude) se activa un tutor socrático inspirado en Kestin et al. (2025, doi:10.1038/s41598-025-97652-6): recibe la solución para orientar y el código quita las frases que la revelen. No pone notas. Todo lo demás se queda en el navegador; antes del primer envío se muestra lo que sale, con correos, teléfonos e identificadores enmascarados (no los nombres propios). El registro para investigación es voluntario y anónimo; publicar resultados exige la aprobación del órgano de ética, consentimiento informado y RGPD.

## Desarrollo

`python3 build.py` monta `index.html`; `node tests/retos_test.cjs` y `node tests/dominio_test.cjs` prueban la lógica. Para adaptarla: `app.json`, `src/curriculum.js` y `src/labs.js`.

## Autoría, licencia y cita

- Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)), Universidad Miguel Hernández de Elche
- Roberto Dale Valdivia ([0000-0002-7262-474X](https://orcid.org/0000-0002-7262-474X)), Universidad Miguel Hernández de Elche
- Martín González Espinosa ([0000-0002-5857-9540](https://orcid.org/0000-0002-5857-9540)), Universidad Miguel Hernández de Elche

Licencia MIT (`LICENSE`). Cita: Borrás Rocher, F., Dale Valdivia, R., González Espinosa, M. (2026). *umh8258: interactive labs for Big data management (UMH Master's Degree in Computational Statistics and Data Science for Decision Making)* (versión 1.0.0) [Software]. https://doi.org/10.5281/zenodo.25769792 Metadatos en `CITATION.cff`.

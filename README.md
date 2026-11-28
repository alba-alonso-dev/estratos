# Estratos

> «Estás de pie sobre 4.540 millones de años. La capa de arriba la estamos escribiendo nosotros.»

Un libro pop-up 3D que se lee **hacia abajo**: la bisagra está arriba y cada hoja que pasas es una capa de roca más antigua, desde la hierba de hoy hasta el polvo del que se formó la Tierra. El canto del libro es un corte geológico: una franja por capa, con su color.

**Léelo en [alba-alonso-dev.github.io/estratos](https://alba-alonso-dev.github.io/estratos/)** (en inglés: [`?lang=en`](https://alba-alonso-dev.github.io/estratos/?lang=en)).

Hecho con [Pliego](https://github.com/alba-alonso-dev/pliego), el motor de libros pop-up de cartulina.

## Las capas

| Capa                 | Cuándo         | Mecanismo o movible                                |
| -------------------- | -------------- | -------------------------------------------------- |
| Superficie           | hoy            | plataforma flotante de hierba                      |
| Antropoceno          | desde 1950     | lengüeta que excava una lata y un hueso de pollo   |
| Cuaternario          | desde 2,58 Ma  | crestas de glaciar en V; solapa de la cueva        |
| Paleógeno            | 56 Ma          | selva en tienda; rueda termómetro                  |
| Límite K-Pg          | 66 Ma          | lengüeta que deja caer el asteroide                |
| Triásico–Jurásico    | 252–143 Ma     | bosque en capas; lengüeta que separa Pangea        |
| Pérmico              | 252 Ma         | volcanes en V; lengüeta con la que el mar se apaga |
| Carbonífero          | 359–299 Ma     | lengüeta que convierte el bosque en carbón         |
| Ordovícico–Devónico  | 487–359 Ma     | superficie del agua como plataforma flotante       |
| Cámbrico             | 539 Ma         | solapa que da la vuelta a _Hallucigenia_           |
| Arcaico–Proterozoico | 3.500–2.100 Ma | estromatolitos apilados; lengüeta que oxida el mar |
| Hadeico              | 4.540 Ma       | rueda con el disco de polvo                        |

Al final, «Subir a la superficie» cierra el libro mientras la cámara sube por el canto.

## Cómo se lee

- Flechas de la pantalla, teclado (↑ ↓) o arrastrando la hoja.
- El corte geológico de la derecha (abajo en el móvil) salta a cualquier capa.
- Los movibles se usan con el ratón o el dedo, y también desde los controles de arriba, con el teclado.
- Con «reducir movimiento» activado en el sistema, las animaciones se quedan quietas.
- `?foto` muestra solo el libro, sin interfaz.

## Datos y textos

Las fechas siguen la carta cronoestratigráfica internacional (ICS 2024/12). Las fuentes de cada dato están en [FUENTES.md](FUENTES.md). Los textos están en `src/locales/` (español e inglés).

Las ilustraciones se generan desde código, en `src/art/`: fondos SVG con grano y tramas, y recortes de cartulina en varias láminas. Se pueden cambiar por dibujos hechos a mano sin tocar los mecanismos.

## Desarrollo

```sh
npm install
npm run dev
```

Requiere Node 24. `npm test`, `npm run lint` y `npm run typecheck` pasan también en la CI.

## Licencia

MIT © Alba Alonso

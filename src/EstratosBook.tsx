import { Book, Spread } from 'pliego'

/**
 * Estratos: un libro con la bisagra arriba. Cada hoja que pasas hacia
 * arriba es una capa de roca más abajo y más atrás en el tiempo.
 */
export function EstratosBook() {
  return (
    <Book hinge="top" size={[1.4, 0.9]} coverColor="#5b4a3c">
      <Spread id="superficie" thickness={0.03} edgeColor="#6f8f3a" />
    </Book>
  )
}

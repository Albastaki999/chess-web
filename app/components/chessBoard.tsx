import React from 'react'
import { Cell } from '../models/Cell';

interface ChessBoardProps {
  board: Cell[][];
}
const ChessBoard = (props: ChessBoardProps) => {
  return (
    <div className='border w-[500px] h-[500px] grid grid-cols-8'>
      {props.board.map((row, i) => (
        row.map((col) => (
          <div className='border'></div>
        ))
      ))}
    </div>
  )
}

export default ChessBoard
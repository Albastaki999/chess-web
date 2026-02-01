'use client'
import { useEffect } from 'react'
import ChessBoard from './chessBoard'
import { useChess } from '../hooks/useChess'

const ChessContainer = () => {
    const { board, initBoard } = useChess();

    useEffect(() => {
        if (board.length === 0) initBoard();
    }, [])

    if (!board || board.length === 0) {
        return <div>Loading board...</div>
    }

    return (
        <div className='w-full h-full flex justify-center items-center'>
            <ChessBoard board={board} />
        </div>
    )
}

export default ChessContainer
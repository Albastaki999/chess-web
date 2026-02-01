'use client'
import React, { createContext, useState } from "react";
import { Cell } from "../models/Cell";

type ChessContextType = {
    board: Cell[][];
    initBoard: () => void;
}

export const ChessContext = createContext<ChessContextType | null>(null);

export function ChessProvider({ children }: { children: React.ReactNode }) {
    const [board, setBoard] = useState<Cell[][]>([]);

    const initBoard = (): void => {
        const newBoard: Cell[][] = [];
        for (let i = 0; i < 8; i++) {
            const row: Cell[] = [];
            for (let j = 0; j < 8; j++) {
                const type = (i + j) % 2 === 0 ? "white" : "black";
                row.push(new Cell(type));
            }
            newBoard.push(row);
        }
        setBoard(newBoard);
    }

    return React.createElement(ChessContext.Provider, { value: { board, initBoard } }, children);
}

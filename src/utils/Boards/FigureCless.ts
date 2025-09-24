import { BoardModel, Cell } from "./Board.ts";

type FigureColor = 'white' | 'black';

function getCoordinates(index: number): { x: number; y: number } {
    return {
        x: Math.floor(index / 8),
        y: index % 8
    };
}

export class Figure {
    readonly board: BoardModel;
    readonly color: FigureColor;
    cell: Cell;
    index: number;
    readonly moving: number;
    x: number;
    y: number;

    constructor(board: BoardModel, color: FigureColor, cell: Cell, index: number) {
        this.board = board;
        this.color = color;
        this.cell = cell;
        this.index = index;
        this.moving = color === "white" ? -1 : 1;

        this.x = cell.x;
        this.y = cell.y;
    }

    stepTo(index: number): void {
        const { x, y } = getCoordinates(index);
        //const currentCoords = getCoordinates(this.index);

        if (x < 0 || x >= 8 || y < 0 || y >= 8) {
            throw new Error(`Invalid coordinates: [${x}, ${y}]`);
        }

        //this.board.boardMatrix[x][y].figure = this;
        //this.board.boardMatrix[currentCoords.x][currentCoords.y].figure = null;

        //this.cell = this.board.boardMatrix[x][y];
        this.index = index;
        this.x = x;
        this.y = y;
    }
}
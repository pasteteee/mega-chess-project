import {Figure} from "./FigureCless.ts"

export class BoardModel {
    readonly size: number = 8;
    boardMatrix: (Cell | null)[][];

    constructor() {
        this.boardMatrix = Array.from({ length: this.size }, () =>
            Array.from({ length: this.size }, () => null));


    }
}

type CellColor = 'white' | 'black';

export class Cell {
    readonly board: BoardModel;
    readonly x: number;
    readonly y: number;
    readonly color: CellColor;
    figure: Figure | null;

    constructor(
        board: BoardModel,
        x: number,
        y: number,
        figure?: new (board: BoardModel, color: CellColor, cell: Cell, id: number) => Figure
    ) {
        this.board = board;
        this.x = x;
        this.y = y;
        this.color = (x + y) % 2 === 0 ? 'white' : 'black';
        this.figure = figure ? new figure(board, this.color, this, y * 8 + x) : null;
    }
}
import { useState } from "react";
import { Chess } from "chess.js";

export function useChessGame(fen) {
    const [game, setGame] = useState(() => new Chess(fen));

    function move(from, to) {
        const copy = new Chess(game.fen());

        const result = copy.move({ from, to });

        if (!result) return null;

        setGame(copy);
        return result;
    }

    return {
        game,
        fen: game.fen(),
        move,
    };
}
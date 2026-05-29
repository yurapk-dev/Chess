import { useState } from "react";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";

const puzzle = {
    title: "Play e4",
    fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    solution: "e4",
};

export default function App() {
    const [game, setGame] = useState(new Chess(puzzle.fen));
    const [result, setResult] = useState("");

    function onDrop(sourceSquare, targetSquare) {
        console.log("DROP");
        console.log(sourceSquare, targetSquare);

        const gameCopy = new Chess(game.fen());

        try {
            const move = gameCopy.move({
                from: sourceSquare,
                to: targetSquare,
                promotion: "q",
            });

            if (!move) {
                setResult("illegal");
                return false;
            }

            setGame(gameCopy);

            if (move.san === puzzle.solution) {
                setResult("correct");
            } else {
                setResult("wrong");
            }

            return true;
        } catch (error) {
            console.log(error);
            return false;
        }
    }

    return (
        <div style={{width: "500px", margin: "40px auto"}}>
            <h2>{puzzle.title}</h2>

            <Chessboard
                id="BasicBoard"
                boardWidth={500}
                position={game.fen()}
                onPieceDrop={onDrop}
            />

            <p>{result}</p>
        </div>
    );
}
import { useState, useMemo } from "react";
import { puzzles } from "./puzzles.js";

export function usePuzzle() {
    const [index, setIndex] = useState(0);

    const puzzle = useMemo(() => {
        return puzzles[index];
    }, [index]);

    function next() {
        setIndex((i) => (i + 1) % puzzles.length);
    }

    return {
        puzzle,
        next,
    };
}
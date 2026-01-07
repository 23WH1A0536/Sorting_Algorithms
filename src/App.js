import { useState, useEffect, useRef } from "react";
import "./App.css";
import {
  insertionSort,
  bubbleSort,
  selectionSort,
  quickSort,
  mergeSort,
} from "./sortingAlgorithms";

function App() {
  const [input, setInput] = useState("");
  const [algo, setAlgo] = useState("merge");
  const [steps, setSteps] = useState([]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [sortedArray, setSortedArray] = useState(null);

  const timer = useRef(null);

  /* ▶ PLAY LOGIC */
  useEffect(() => {
    if (playing && steps.length > 0) {
      timer.current = setInterval(() => {
        setIndex((i) => {
          if (i >= steps.length - 1) {
            clearInterval(timer.current);
            setPlaying(false);
            setSortedArray(steps[steps.length - 1].array);
            return i;
          }
          return i + 1;
        });
      }, 800);
    }
    return () => clearInterval(timer.current);
  }, [playing, steps]);

  /* 🔄 GENERATE STEPS */
  function generate() {
    if (!input.trim()) return;

    const arr = input.split(",").map(Number);
    let s = [];

    if (algo === "insertion") s = insertionSort([...arr]);
    if (algo === "bubble") s = bubbleSort([...arr]);
    if (algo === "selection") s = selectionSort([...arr]);
    if (algo === "quick") s = quickSort([...arr]);
    if (algo === "merge") s = mergeSort([...arr]);

    setSteps(s);
    setIndex(0);
    setPlaying(false);
    setSortedArray(null);
  }

  const step = steps[index];

  return (
    <div>
      <h1>Sorting Algorithm Visualizer</h1>

      {/* INPUT + ALGORITHM */}
      <div className="card">
        <input
          value={input}
          placeholder="Enter the numbers to be sorted"
          onChange={(e) => setInput(e.target.value)}
        />

        <select value={algo} onChange={(e) => setAlgo(e.target.value)}>
          <option value="merge">Merge Sort</option>
          <option value="quick">Quick Sort</option>
          <option value="insertion">Insertion Sort</option>
          <option value="bubble">Bubble Sort</option>
          <option value="selection">Selection Sort</option>
        </select>

        <button onClick={generate}>Generate Steps</button>
      </div>

      {/* CONTROLS */}
      <div className="card">
        <button onClick={() => setIndex(Math.max(index - 1, 0))}>⏮ Prev</button>
        <button onClick={() => setPlaying(true)}>▶ Play</button>
        <button onClick={() => setPlaying(false)}>⏸ Pause</button>
        <button
          onClick={() => {
            const next = Math.min(index + 1, steps.length - 1);
            setIndex(next);
            if (next === steps.length - 1) {
              setSortedArray(steps[steps.length - 1].array);
            }
          }}
        >
          ⏭ Next
        </button>
      </div>

      {/* STEP VISUALIZATION */}
      {step && (
        <>
          <p className="card">{step.text}</p>

          <div className="array">
            {step.array.map((v, i) => (
              <div
                key={i}
                className={`box
                  ${step.compare?.includes(i) ? "compare" : ""}
                  ${
                    step.compare &&
                    step.compare.length === 2 &&
                    step.compare[1] === i
                      ? "active"
                      : ""
                  }
                  ${step.pivot === i ? "pivot" : ""}
                  ${step.sorted?.includes(i) ? "sorted" : ""}
                `}
              >
                {v}
              </div>
            ))}
          </div>
        </>
      )}

      {/* FINAL SORTED ARRAY */}
      {sortedArray && (
        <div className="result-card">
          Sorted Array: {sortedArray.join(", ")}
        </div>
      )}
    </div>
  );
}

export default App;

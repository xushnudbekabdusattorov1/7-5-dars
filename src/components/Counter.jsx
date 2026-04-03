import { useState } from "react";
import StepControl from "./StepControl.jsx";
import DirectionLock from "./DirectionLock.jsx";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(100);
  const [direction, setDirection] = useState("free");

  const increment = () => {
    setCount((prev) => Math.min(prev + step, max));
  };

  const decrement = () => {
    setCount((prev) => Math.max(prev - step, min));
  };

  const reset = () => {
    setCount(min > 0 ? min : 0);
  };

  const canIncrement = direction !== "decrement" && count < max;
  const canDecrement = direction !== "increment" && count > min;

  const progress = ((count - min) / (max - min)) * 100;

  return (
    <div className="counter-card">
      <div className="counter-header">
        <h1 className="counter-title">Smart Counter</h1>
        <p className="counter-sub">useState hook amaliyoti</p>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
        <div className="progress-labels">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      </div>

      <div className="count-display">
        <span className="count-value">{count}</span>
      </div>

      <div className="counter-controls">
        <button
          className="ctrl-btn decrement"
          onClick={decrement}
          disabled={!canDecrement}
          aria-label="Kamaytirish"
        >
          −
        </button>
        <button
          className="reset-btn"
          onClick={reset}
          aria-label="Reset"
        >
          Reset
        </button>
        <button
          className="ctrl-btn increment"
          onClick={increment}
          disabled={!canIncrement}
          aria-label="Oshirish"
        >
          +
        </button>
      </div>

      <div className="settings-panel">
        <StepControl
          step={step}
          setStep={setStep}
          min={min}
          setMin={setMin}
          max={max}
          setMax={setMax}
        />
        <DirectionLock direction={direction} setDirection={setDirection} />
      </div>
    </div>
  );
}

export default function StepControl({ step, setStep, min, setMin, max, setMax }) {
  const handleStep = (val) => {
    const num = parseInt(val);
    if (!isNaN(num) && num > 0) setStep(num);
    else if (val === "") setStep("");
  };

  const handleMin = (val) => {
    const num = parseInt(val);
    if (!isNaN(num) && num < max) setMin(num);
    else if (val === "") setMin("");
  };

  const handleMax = (val) => {
    const num = parseInt(val);
    if (!isNaN(num) && num > min) setMax(num);
    else if (val === "") setMax("");
  };

  return (
    <div className="step-control">
      <div className="input-row">
        <div className="input-group">
          <label className="section-label">Qadam</label>
          <input
            type="number"
            className="ctrl-input"
            value={step}
            min={1}
            onChange={(e) => handleStep(e.target.value)}
          />
        </div>
        <div className="input-group">
          <label className="section-label">Min</label>
          <input
            type="number"
            className="ctrl-input"
            value={min}
            onChange={(e) => handleMin(e.target.value)}
          />
        </div>
        <div className="input-group">
          <label className="section-label">Max</label>
          <input
            type="number"
            className="ctrl-input"
            value={max}
            onChange={(e) => handleMax(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

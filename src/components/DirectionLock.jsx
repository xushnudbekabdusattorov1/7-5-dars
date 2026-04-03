export default function DirectionLock({ direction, setDirection }) {
  const options = [
    { value: "free", label: "Erkin", icon: "⇅" },
    { value: "increment", label: "Faqat ↑", icon: "↑" },
    { value: "decrement", label: "Faqat ↓", icon: "↓" },
  ];

  return (
    <div className="direction-lock">
      <label className="section-label">Yo'nalish</label>
      <div className="direction-buttons">
        {options.map((opt) => (
          <button
            key={opt.value}
            className={`dir-btn ${direction === opt.value ? "active" : ""}`}
            onClick={() => setDirection(opt.value)}
          >
            <span className="dir-icon">{opt.icon}</span>
            <span className="dir-label">{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

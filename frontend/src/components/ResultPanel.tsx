import { useEffect, useRef, useState } from "react";
import { Activity, ShieldAlert, CheckCircle2, AlertTriangle, Layers } from "lucide-react";
import type { PredictionResponse } from "../types";

interface ResultPanelProps {
  result: PredictionResponse | null;
  isScanning: boolean;
}

function useAnimatedNumber(target: number, duration = 700) {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const start = performance.now();
    const from = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(from + (target - from) * eased);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  return value;
}

export function ResultPanel({ result, isScanning }: ResultPanelProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const confidencePct = result ? result.confidence * 100 : 0;
  const pneumoniaPct = result ? result.pneumonia_probability * 100 : 0;
  const normalPct = result ? (1 - result.pneumonia_probability) * 100 : 0;

  const animatedConfidence = useAnimatedNumber(confidencePct, 750);
  const animatedPneumonia = useAnimatedNumber(pneumoniaPct, 750);
  const animatedNormal = useAnimatedNumber(normalPct, 750);

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (animatedConfidence / 100) * circumference;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      ry: (px - 0.5) * 8,
      rx: -(py - 0.5) * 8,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const isPneumonia = result?.prediction === "PNEUMONIA";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
      className="card-3d result-card"
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        ["--glare-x" as string]: `${tilt.gx}%`,
        ["--glare-y" as string]: `${tilt.gy}%`,
      }}
    >
      <div className="card-glare" aria-hidden="true" />

      <div className="card-header">
        <div className="card-title-group">
          <span className="step-chip">02</span>
          <div>
            <h2>Diagnostic Inference</h2>
            <p>MobileNetV2 two-stage transfer learning output</p>
          </div>
        </div>
        <div className="model-tag">
          <Layers size={14} />
          <span>v1.0 Keras</span>
        </div>
      </div>

      {isScanning ? (
        <div className="result-skeleton">
          <div className="skeleton-ring">
            <div className="skeleton-ring-inner" />
          </div>
          <div className="skeleton-lines">
            <div className="skeleton-bar w-60" />
            <div className="skeleton-bar w-90" />
            <div className="skeleton-bar w-75" />
          </div>
          <p className="skeleton-caption">Running forward pass on 224×224 tensor...</p>
        </div>
      ) : result ? (
        <div className="result-content animate-enter">
          <div className="gauge-section">
            <div className="radial-gauge">
              <svg viewBox="0 0 140 140" className="gauge-svg">
                <defs>
                  <linearGradient id="greySilverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#111827" />
                    <stop offset="50%" stopColor="#4b5563" />
                    <stop offset="100%" stopColor="#9ca3af" />
                  </linearGradient>
                </defs>
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  className="gauge-track"
                />
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  className="gauge-fill"
                  stroke="url(#greySilverGrad)"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>
              <div className="gauge-center">
                <span className="gauge-value">{animatedConfidence.toFixed(1)}%</span>
                <span className="gauge-label">CONFIDENCE</span>
              </div>
            </div>

            <div className="prediction-summary">
              <span className="summary-eyebrow">CLASSIFICATION</span>
              <div className={`prediction-badge ${isPneumonia ? "badge-elevated" : "badge-clear"}`}>
                {isPneumonia ? <AlertTriangle size={18} /> : <CheckCircle2 size={18} />}
                <span>{result.prediction}</span>
              </div>
              <p className="summary-note">
                {isPneumonia
                  ? "Model detected patterns consistent with pneumonia above the 0.50 decision threshold."
                  : "Model classified this radiograph within normal baseline parameters."}
              </p>
            </div>
          </div>

          <div className="prob-breakdown">
            <div className="prob-row">
              <div className="prob-label-row">
                <span>PNEUMONIA Probability</span>
                <span className="mono">{animatedPneumonia.toFixed(2)}%</span>
              </div>
              <div className="prob-track">
                <div
                  className="prob-bar prob-bar-dark"
                  style={{ width: `${pneumoniaPct}%` }}
                />
              </div>
            </div>

            <div className="prob-row">
              <div className="prob-label-row">
                <span>NORMAL Probability</span>
                <span className="mono">{animatedNormal.toFixed(2)}%</span>
              </div>
              <div className="prob-track">
                <div
                  className="prob-bar prob-bar-light"
                  style={{ width: `${normalPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="disclaimer-box">
            <ShieldAlert size={16} className="disclaimer-icon" />
            <p>{result.disclaimer}</p>
          </div>
        </div>
      ) : (
        <div className="result-empty">
          <div className="empty-cube-wrap" aria-hidden="true">
            <div className="cube-3d">
              <div className="cube-face front" />
              <div className="cube-face back" />
              <div className="cube-face right" />
              <div className="cube-face left" />
              <div className="cube-face top" />
              <div className="cube-face bottom" />
            </div>
          </div>
          <h3>Awaiting Radiograph</h3>
          <p>
            Upload a chest X-ray image on the left and click{" "}
            <strong>Run 3D Classification</strong> to inspect model confidence and
            class probabilities.
          </p>
          <div className="idle-metrics">
            <span>
              <Activity size={13} /> Threshold: 0.50
            </span>
            <span>Input: 224×224 RGB</span>
          </div>
        </div>
      )}
    </div>
  );
}

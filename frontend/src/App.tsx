import { useEffect, useState } from "react";
import { Activity, Cpu, RefreshCw, History } from "lucide-react";
import { checkHealth, predictXRay } from "./api";
import { ThreeScene } from "./components/ThreeScene";
import { XRayScanner3D } from "./components/XRayScanner3D";
import { ResultPanel } from "./components/ResultPanel";
import type { HealthResponse, PredictionResponse, ScanHistoryItem } from "./types";

export function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<ScanHistoryItem[]>([]);

  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [healthChecking, setHealthChecking] = useState(true);

  const fetchHealth = async () => {
    setHealthChecking(true);
    try {
      const data = await checkHealth();
      setHealth(data);
    } catch {
      setHealth(null);
    } finally {
      setHealthChecking(false);
    }
  };

  useEffect(() => {
    fetchHealth();
    const interval = setInterval(fetchHealth, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleSelectFile = (file: File) => {
    setSelectedFile(file);
    setResult(null);
    setError(null);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleClear = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile || isScanning) return;
    setIsScanning(true);
    setError(null);

    try {
      const prediction = await predictXRay(selectedFile);
      setResult(prediction);

      if (previewUrl) {
        const item: ScanHistoryItem = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          filename: selectedFile.name,
          previewUrl,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          result: prediction,
        };
        setHistory((prev) => [item, ...prev].slice(0, 6));
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to reach the FastAPI backend. Ensure uvicorn is running on port 8000."
      );
    } finally {
      setIsScanning(false);
    }
  };

  const handleSelectHistory = (item: ScanHistoryItem) => {
    setPreviewUrl(item.previewUrl);
    setResult(item.result);
    setSelectedFile(null);
    setError(null);
  };

  const isOnline = health?.status === "ok" && health?.model_loaded;

  return (
    <div className="app-shell">
      <ThreeScene
        isScanning={isScanning}
        prediction={result?.prediction ?? null}
      />

      <div className="app-content">
        <header className="top-bar">
          <div className="brand">
            <div className="brand-mark">
              <Cpu size={20} strokeWidth={1.8} />
            </div>
            <div>
              <h1>PneumoScan 3D</h1>
              <p>Chest X-Ray Transfer Learning Workspace</p>
            </div>
          </div>

          <div className="status-controls">
            <div
              className={`status-pill ${
                isOnline ? "status-online" : "status-offline"
              }`}
              title={
                isOnline
                  ? "FastAPI backend & MobileNetV2 model ready"
                  : "Backend offline — start uvicorn backend.main:app --reload"
              }
            >
              <span className="status-dot" />
              <Activity size={14} />
              <span>
                {healthChecking && !health
                  ? "Connecting API..."
                  : isOnline
                  ? "API Online • Model Loaded"
                  : health
                  ? "API Online • Model Missing"
                  : "API Offline (Port 8000)"}
              </span>
            </div>

            <button
              type="button"
              className="refresh-btn"
              onClick={fetchHealth}
              title="Refresh API status"
              aria-label="Refresh API status"
            >
              <RefreshCw
                size={15}
                className={healthChecking ? "spin-slow" : ""}
              />
            </button>
          </div>
        </header>

        <main className="workspace-grid">
          <XRayScanner3D
            selectedFile={selectedFile}
            previewUrl={previewUrl}
            isScanning={isScanning}
            error={error}
            onSelectFile={handleSelectFile}
            onClear={handleClear}
            onAnalyze={handleAnalyze}
          />

          <ResultPanel result={result} isScanning={isScanning} />
        </main>

        {history.length > 0 && (
          <section className="history-section animate-enter">
            <div className="history-header">
              <History size={16} />
              <h3>Session Scan History</h3>
              <span className="history-count">{history.length}</span>
            </div>

            <div className="history-grid">
              {history.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="history-card"
                  onClick={() => handleSelectHistory(item)}
                >
                  <img
                    src={item.previewUrl}
                    alt={item.filename}
                    className="history-thumb"
                  />
                  <div className="history-info">
                    <span className="history-name" title={item.filename}>
                      {item.filename}
                    </span>
                    <div className="history-meta">
                      <span
                        className={`history-tag ${
                          item.result.prediction === "PNEUMONIA"
                            ? "tag-dark"
                            : "tag-light"
                        }`}
                      >
                        {item.result.prediction}
                      </span>
                      <span className="history-conf">
                        {(item.result.confidence * 100).toFixed(1)}%
                      </span>
                      <span className="history-time">{item.timestamp}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default App;

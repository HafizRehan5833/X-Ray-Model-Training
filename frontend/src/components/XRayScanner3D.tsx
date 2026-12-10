import { useRef, useState } from "react";
import { Upload, ScanLine, X, FileImage, Sparkles } from "lucide-react";

interface XRayScanner3DProps {
  selectedFile: File | null;
  previewUrl: string | null;
  isScanning: boolean;
  error: string | null;
  onSelectFile: (file: File) => void;
  onClear: () => void;
  onAnalyze: () => void;
}

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png"]);
const MAX_BYTES = 10 * 1024 * 1024;

export function XRayScanner3D({
  selectedFile,
  previewUrl,
  isScanning,
  error,
  onSelectFile,
  onClear,
  onAnalyze,
}: XRayScanner3DProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const validateAndSelect = (file: File) => {
    setLocalError(null);
    if (!ALLOWED_TYPES.has(file.type)) {
      setLocalError("Only JPEG or PNG chest X-ray images are supported.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setLocalError("Image exceeds the 10 MB upload limit.");
      return;
    }
    onSelectFile(file);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 10;
    const rx = -(py - 0.5) * 10;
    setTilt({ rx, ry, gx: px * 100, gy: py * 100 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) validateAndSelect(file);
  };

  const displayError = localError || error;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="card-3d scanner-card"
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        ["--glare-x" as string]: `${tilt.gx}%`,
        ["--glare-y" as string]: `${tilt.gy}%`,
      }}
    >
      <div className="card-glare" aria-hidden="true" />

      <div className="card-header">
        <div className="card-title-group">
          <span className="step-chip">01</span>
          <div>
            <h2>Radiograph Input</h2>
            <p>Upload a frontal chest X-ray (JPEG / PNG, max 10 MB)</p>
          </div>
        </div>
        {selectedFile && !isScanning && (
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              setLocalError(null);
              onClear();
            }}
            title="Clear image"
            aria-label="Clear selected image"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div
        className={`dropzone ${isDragging ? "dropzone-active" : ""} ${
          previewUrl ? "dropzone-has-preview" : ""
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !previewUrl && inputRef.current?.click()}
        role={previewUrl ? undefined : "button"}
        tabIndex={previewUrl ? undefined : 0}
        onKeyDown={(e) => {
          if (!previewUrl && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) validateAndSelect(file);
            e.target.value = "";
          }}
        />

        {previewUrl ? (
          <div className="xray-stage">
            <img
              src={previewUrl}
              alt="Uploaded chest X-ray preview"
              className={`xray-preview ${isScanning ? "xray-scanning" : ""}`}
            />

            {/* Precision 3D reticle corners */}
            <div className="reticle reticle-tl" />
            <div className="reticle reticle-tr" />
            <div className="reticle reticle-bl" />
            <div className="reticle reticle-br" />

            {/* Subtle diagnostic grid overlay */}
            <div className="xray-grid-overlay" aria-hidden="true" />

            {/* Animated laser scanline during inference */}
            {isScanning && (
              <div className="scan-overlay" aria-live="polite">
                <div className="scan-beam" />
                <div className="scan-badge">
                  <span className="pulse-dot" />
                  <span>ANALYZING • MOBILENETV2</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="dropzone-empty">
            <div className="upload-orb">
              <Upload size={24} strokeWidth={1.8} />
            </div>
            <h3>Drop chest X-ray here</h3>
            <p>or click to browse from your device</p>
            <span className="format-pills">JPEG • PNG • 224×224 Normalized</span>
          </div>
        )}
      </div>

      {selectedFile && (
        <div className="file-meta-bar">
          <div className="file-meta-info">
            <FileImage size={15} />
            <span className="file-name" title={selectedFile.name}>
              {selectedFile.name}
            </span>
          </div>
          <span className="file-size">
            {(selectedFile.size / 1024).toFixed(1)} KB
          </span>
        </div>
      )}

      {displayError && (
        <div className="error-banner" role="alert">
          {displayError}
        </div>
      )}

      <div className="action-row">
        {previewUrl && (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => inputRef.current?.click()}
            disabled={isScanning}
          >
            Replace Image
          </button>
        )}
        <button
          type="button"
          className="btn-primary"
          onClick={onAnalyze}
          disabled={!selectedFile || isScanning}
        >
          {isScanning ? (
            <>
              <ScanLine size={18} className="spin-slow" />
              <span>Scanning Radiograph...</span>
            </>
          ) : (
            <>
              <Sparkles size={18} />
              <span>Run 3D Classification</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

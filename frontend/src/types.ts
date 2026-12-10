export interface HealthResponse {
  status: string;
  model_loaded: boolean;
}

export interface PredictionResponse {
  prediction: "NORMAL" | "PNEUMONIA" | string;
  pneumonia_probability: number;
  confidence: number;
  disclaimer: string;
}

export interface ScanHistoryItem {
  id: string;
  filename: string;
  previewUrl: string;
  timestamp: string;
  result: PredictionResponse;
}

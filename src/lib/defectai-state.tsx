import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

import type { DatasetPreview, PreviewPrediction } from "@/lib/defectai";

interface DefectAIState {
  dataset: DatasetPreview | null;
  predictions: PreviewPrediction[];
  setDataset: (dataset: DatasetPreview | null) => void;
  setPredictions: (predictions: PreviewPrediction[]) => void;
}

const DefectAIContext = createContext<DefectAIState | null>(null);

export function DefectAIProvider({ children }: { children: ReactNode }) {
  const [dataset, setDataset] = useState<DatasetPreview | null>(null);
  const [predictions, setPredictions] = useState<PreviewPrediction[]>([]);
  const value = useMemo(
    () => ({ dataset, predictions, setDataset, setPredictions }),
    [dataset, predictions],
  );

  return <DefectAIContext.Provider value={value}>{children}</DefectAIContext.Provider>;
}

export function useDefectAI() {
  const state = useContext(DefectAIContext);
  if (!state) throw new Error("useDefectAI must be used inside DefectAIProvider");
  return state;
}
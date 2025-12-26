export interface AnalysisIssue {
  type: 'error' | 'warning';
  line: number;
  message: string;
}

export interface AnalysisResult {
  score: number;
  summary: string;
  issues: AnalysisIssue[];
  suggestions: string[];
}

export interface AnalysisState {
  isAnalyzing: boolean;
  result: AnalysisResult | null;
  error: string | null;
  fileName: string | null;
  fileContent: string | null;
}

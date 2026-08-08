export interface RepairPreset {
  id: string;
  title: string;
  category: 'Runtime Error' | 'Async / Concurrency' | 'Type Safety' | 'React / State' | 'Memory Leak';
  filename: string;
  language: string;
  buggyCode: string;
  stackTrace: string;
  issueDescription: string;
}

export interface RepairRequest {
  filename: string;
  language: string;
  sourceCode: string;
  stackTrace: string;
  issueDescription: string;
  strictMode: boolean;
  preserveComments: boolean;
}

export interface RepairResponse {
  bugAnalysis: string;
  fixedCode: string;
  explanationDetails: string[];
  edgeCasesHandled: string[];
  isFallback?: boolean;
}

export interface DiffLine {
  type: 'added' | 'removed' | 'normal';
  content: string;
  oldLineNumber?: number;
  newLineNumber?: number;
}

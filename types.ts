// Fix: Import React to resolve 'Cannot find namespace React' error
import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface AIAnalysisResult {
  recommendedService: string;
  refinedMessage: string;
  complexityScore: number;
}

export enum ContactStatus {
  IDLE,
  ANALYZING,
  SUCCESS,
  ERROR
}
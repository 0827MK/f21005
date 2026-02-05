// packages/frontend/src/pages/edu/scenarios/index.ts
export interface Choice {
    text: string;
    danger: '低い' | '中' | '高';
    review: string;
  }

  export interface Step {
    sender: 'self' | 'other';
    text: string;
    icon?: string; // 相手の場合はアイコン表示
    choices?: Choice[];
    delay?: number;
  }

  export interface Scenario {
    name: string;
    steps: Step[];
  }
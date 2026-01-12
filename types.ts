export interface FolderItem {
  id: string;
  name: string;
  description: string;
  mandatory?: boolean;
}

export interface ComparisonPoint {
  feature: string;
  traditional: string;
  suite: string;
}

export enum ViewState {
  LANDING = 'LANDING',
  DASHBOARD_PREVIEW = 'DASHBOARD_PREVIEW'
}
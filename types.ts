
export interface RecapData {
  title: string;
  summary: string;
  topStat: string;
  playstyle: string;
  imageUrl: string;
}

export interface RecapTextData {
  title: string;
  summary:string;
  topStat: string;
  playstyle: string;
  imagePrompt: string;
}

export enum View {
  LANDING = 'landing',
  LOADING = 'loading',
  CARD = 'card',
}

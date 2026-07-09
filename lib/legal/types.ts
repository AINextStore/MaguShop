export interface LegalSection {
  id?: string;
  title?: string;
  content: string;
}

export interface LegalPageContent {
  title: string;
  description: string;
  path: string;
  updatedAt?: string;
  sections: LegalSection[];
}

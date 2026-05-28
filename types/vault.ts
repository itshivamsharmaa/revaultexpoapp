export interface VaultEntry {
  id: string;
  title: string;
  website: string;
  username: string;
  password: string;
  notes?: string;

  createdAt: number;
  updatedAt: number;
}
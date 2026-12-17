export interface Lead {
  id: string;
  name: string;
  number: string;
  email: string;
  domain: string;
  challenge: string;
  timeline: string;
  hear: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}
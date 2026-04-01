export interface Election {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  status: 'Draft' | 'Active' | 'Closed' | 'Archived';
  votingMethod: string;
}

export interface Voter {
  id: string;
  name: string;
  email: string;
  contact: string;
  status: 'Verified' | 'Unverified';
  voted: boolean;
  registeredAt: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
  ipAddress: string;
  severity: 'info' | 'warning' | 'critical';
}

export interface Result {
  candidateName: string;
  votes: number;
  percentage: number;
}

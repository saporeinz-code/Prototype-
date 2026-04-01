import { Election, Voter, LogEntry } from './types';

export const MOCK_ELECTIONS: Election[] = [
  {
    id: '1',
    title: 'Student Council Election 2026',
    startDate: '2026-04-01',
    endDate: '2026-04-05',
    status: 'Active',
    votingMethod: 'Online',
  },
  {
    id: '2',
    title: 'Faculty Representative Election',
    startDate: '2026-03-15',
    endDate: '2026-03-20',
    status: 'Closed',
    votingMethod: 'Online',
  },
];

export const MOCK_VOTERS: Voter[] = [
  {
    id: 'V001',
    name: 'John Doe',
    email: 'john@example.com',
    contact: '+1234567890',
    status: 'Verified',
    voted: true,
    registeredAt: '2026-03-01 09:00',
  },
  {
    id: 'V002',
    name: 'Jane Smith',
    email: 'jane@example.com',
    contact: '+1234567891',
    status: 'Verified',
    voted: false,
    registeredAt: '2026-03-02 10:30',
  },
  {
    id: 'V003',
    name: 'Robert Brown',
    email: 'robert@example.com',
    contact: '+1234567892',
    status: 'Unverified',
    voted: false,
    registeredAt: '2026-03-05 14:15',
  },
];

export const MOCK_LOGS: LogEntry[] = [
  {
    id: 'L001',
    timestamp: 'Apr 1, 2026 08:14:50',
    user: 'admin',
    action: 'page view',
    details: 'Viewed audit logs',
    ipAddress: '127.0.0.1',
    severity: 'info',
  },
  {
    id: 'L002',
    timestamp: 'Apr 1, 2026 08:10:22',
    user: 'admin',
    action: 'login',
    details: 'Successful login',
    ipAddress: '127.0.0.1',
    severity: 'info',
  },
  {
    id: 'L003',
    timestamp: 'Mar 31, 2026 23:45:12',
    user: 'system',
    action: 'backup',
    details: 'Automatic database backup completed',
    ipAddress: '::1',
    severity: 'info',
  },
];

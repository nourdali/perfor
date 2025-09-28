export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  avatar: string;
  rating?: number;
  feedback?: string;
}

export interface Vote {
  id?: number;
  voterId: number;
  colleagueId: number;
  rating: number;
  feedback?: string;
  weekNumber: number;
  year: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface VoteStats {
  averageRating: number;
  totalVotes: number;
  weeklyTrend: number;
  topPerformer: boolean;
}

export interface WeeklyVotingSummary {
  weekNumber: number;
  year: number;
  startDate: Date;
  endDate: Date;
  status: 'open' | 'closed';
  timeRemaining?: string;
  participationRate: number;
}

export interface VoteDraft {
  voterId: number;
  votes: {
    colleagueId: number;
    rating?: number;
    feedback?: string;
  }[];
  weekNumber: number;
  year: number;
  lastUpdated: Date;
}

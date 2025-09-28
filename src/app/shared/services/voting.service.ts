import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, Vote, VoteStats, WeeklyVotingSummary, VoteDraft } from '../models/voting.models';

@Injectable({
  providedIn: 'root'
})
export class VotingService {
  private votingStatusSubject = new BehaviorSubject<WeeklyVotingSummary | null>(null);
  private draftVotesSubject = new BehaviorSubject<VoteDraft | null>(null);

  constructor(private http: HttpClient) {
    this.loadCurrentVotingPeriod();
  }

  // Get list of colleagues available for voting
  getColleagues(): Observable<User[]> {
    return this.http.get<User[]>(`${environment.apiUrl}/colleagues`).pipe(
      map(colleagues => colleagues.map(colleague => ({
        ...colleague,
        avatar: colleague.avatar || environment.defaultAvatars[`user${colleague.id}`]
      })))
    );
  }

  // Get current voting period status
  getCurrentVotingPeriod(): Observable<WeeklyVotingSummary> {
    return this.http.get<WeeklyVotingSummary>(`${environment.apiUrl}/voting/current-period`).pipe(
      tap(status => this.votingStatusSubject.next(status))
    );
  }

  // Submit votes for the current period
  submitVotes(votes: Vote[]): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/voting/submit`, votes).pipe(
      tap(() => {
        // Clear draft after successful submission
        this.draftVotesSubject.next(null);
      })
    );
  }

  // Save votes as draft
  saveDraft(draft: VoteDraft): Observable<VoteDraft> {
    return this.http.post<VoteDraft>(`${environment.apiUrl}/voting/draft`, draft).pipe(
      tap(savedDraft => this.draftVotesSubject.next(savedDraft))
    );
  }

  // Get saved draft for current period
  getDraft(userId: number): Observable<VoteDraft | null> {
    return this.http.get<VoteDraft>(`${environment.apiUrl}/voting/draft/${userId}`).pipe(
      tap(draft => this.draftVotesSubject.next(draft))
    );
  }

  // Get voting statistics for a user
  getUserStats(userId: number): Observable<VoteStats> {
    return this.http.get<VoteStats>(`${environment.apiUrl}/voting/stats/${userId}`);
  }

  // Helper method to load current voting period
  private loadCurrentVotingPeriod(): void {
    this.getCurrentVotingPeriod().subscribe();
  }

  // Get voting status as observable
  get votingStatus$(): Observable<WeeklyVotingSummary | null> {
    return this.votingStatusSubject.asObservable();
  }

  // Get draft votes as observable
  get draftVotes$(): Observable<VoteDraft | null> {
    return this.draftVotesSubject.asObservable();
  }
}

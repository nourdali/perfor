import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, query, stagger, animateChild, style, animate } from '@angular/animations';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

// Material Imports
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

// Application Imports
import { VotingService } from '../../shared/services/voting.service';
import { AnimationService } from '../../shared/services/animation.service';
import { User, Vote, WeeklyVotingSummary, VoteDraft } from '../../shared/models/voting.models';

@Component({
  selector: 'app-weekly-vote',
  templateUrl: './weekly-vote.component.html',
  styleUrls: ['./weekly-vote.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressBarModule,
    MatSelectModule,
    MatSnackBarModule
  ],
  animations: [
    trigger('colleaguesList', [
      transition('* => *', [
        query(':enter', [
          style({ transform: 'translateY(20px)', opacity: 0 }),
          stagger(100, [
            animate('300ms cubic-bezier(0.35, 0, 0.25, 1)', 
              style({ transform: 'translateY(0)', opacity: 1 }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class WeeklyVoteComponent implements OnInit, OnDestroy {
  currentWeek!: number;
  timeRemaining: string = '';
  hasVoted: boolean = false;
  nextVotingPeriod: string = '';
  ratings: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  colleagues: User[] = [];
  votingPeriod: WeeklyVotingSummary | null = null;
  draftSaved: boolean = false;
  loading: boolean = true;
  
  private currentUserId = 1; // This would come from your auth service
  private destroy$ = new Subject<void>();
  private autoSaveInterval: any;

  constructor(
    private votingService: VotingService,
    private animationService: AnimationService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadVotingPeriod();
    this.loadColleagues();
    this.setupAutosave();
    this.loadDraft();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    if (this.autoSaveInterval) {
      clearInterval(this.autoSaveInterval);
    }
  }

  private loadVotingPeriod(): void {
    this.votingService.getCurrentVotingPeriod()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (period) => {
          this.votingPeriod = period;
          this.currentWeek = period.weekNumber;
          this.updateTimeRemaining(period);
          this.loading = false;
        },
        error: (error) => {
          this.snackBar.open('Error loading voting period', 'Close', { duration: 3000 });
          this.loading = false;
        }
      });
  }

  private loadColleagues(): void {
    this.votingService.getColleagues()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (colleagues) => {
          this.colleagues = colleagues.filter(c => c.id !== this.currentUserId);
        },
        error: (error) => {
          this.snackBar.open('Error loading colleagues', 'Close', { duration: 3000 });
        }
      });
  }

  private loadDraft(): void {
    this.votingService.getDraft(this.currentUserId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (draft) => {
          if (draft) {
            this.applyDraft(draft);
          }
        }
      });
  }

  private applyDraft(draft: VoteDraft): void {
    draft.votes.forEach(vote => {
      const colleague = this.colleagues.find(c => c.id === vote.colleagueId);
      if (colleague) {
        colleague.rating = vote.rating;
        colleague.feedback = vote.feedback;
      }
    });
    this.draftSaved = true;
  }

  private setupAutosave(): void {
    this.autoSaveInterval = setInterval(() => {
      if (this.isAnyVoteSubmitted() && !this.hasVoted) {
        this.saveAsDraft();
      }
    }, 60000); // Auto-save every minute
  }

  private updateTimeRemaining(period: WeeklyVotingSummary): void {
    const endDate = new Date(period.endDate);
    const now = new Date();
    const diff = endDate.getTime() - now.getTime();
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    this.timeRemaining = days > 0 
      ? `${days} days`
      : `${hours} hours`;
  }

  isAnyVoteSubmitted(): boolean {
    return this.colleagues.some(c => c.rating !== undefined);
  }

  areAllVotesSubmitted(): boolean {
    return this.colleagues.every(c => c.rating !== undefined);
  }

  async saveAsDraft(): Promise<void> {
    const draft: VoteDraft = {
      voterId: this.currentUserId,
      votes: this.colleagues.map(c => ({
        colleagueId: c.id,
        rating: c.rating,
        feedback: c.feedback
      })),
      weekNumber: this.currentWeek,
      year: new Date().getFullYear(),
      lastUpdated: new Date()
    };

    try {
      await this.votingService.saveDraft(draft).toPromise();
      this.draftSaved = true;
      this.snackBar.open('Draft saved successfully', 'Close', { duration: 2000 });
    } catch (error) {
      this.snackBar.open('Error saving draft', 'Close', { duration: 3000 });
    }
  }

  async submitVotes(): Promise<void> {
    if (!this.areAllVotesSubmitted()) {
      this.snackBar.open('Please rate all colleagues before submitting', 'Close', { duration: 3000 });
      return;
    }

    const votes: Vote[] = this.colleagues.map(c => ({
      voterId: this.currentUserId,
      colleagueId: c.id,
      rating: c.rating!,
      feedback: c.feedback,
      weekNumber: this.currentWeek,
      year: new Date().getFullYear()
    }));

    try {
      await this.votingService.submitVotes(votes).toPromise();
      this.hasVoted = true;
      this.draftSaved = false;
      this.snackBar.open('Votes submitted successfully!', 'Close', { duration: 3000 });
    } catch (error) {
      this.snackBar.open('Error submitting votes', 'Close', { duration: 3000 });
    }
  }

  viewResults(): void {
    // This would navigate to the results view
    console.log('Navigating to results view...');
  }

  onRatingChange(colleague: User): void {
    this.draftSaved = false;
  }

  onFeedbackChange(colleague: User): void {
    this.draftSaved = false;
  }
}

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { SessionService } from '../../../core/services/session.service';
import { WorkoutSession } from '../../../core/models/session.model';

@Component({
  selector: 'app-sessions-list',
  standalone: true,
  imports: [CommonModule, DatePipe, DecimalPipe],
  templateUrl: './sessions-list.component.html',
  styleUrls: ['./sessions-list.component.scss']
})
export class SessionsListComponent implements OnInit {
  sessions: WorkoutSession[] = [];
  loading = true;
  navigating = false;

  constructor(
    private sessionService: SessionService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadSessions();
  }

  loadSessions(): void {
    this.loading = true;
    this.cdr.detectChanges();

    this.sessionService.getAll().subscribe({
      next: (data) => {
        this.sessions = data.sort((a, b) =>
          new Date(b.sessionDate).getTime() - new Date(a.sessionDate).getTime()
        );
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  createSession(): void {
    this.router.navigate(['/sessions/new']);
  }

  viewSession(id: number, event?: Event): void {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (this.navigating) return;
    this.navigating = true;
    // Navega para edição ao invés de visualização
    this.router.navigate(['/sessions/edit', id]).then(() => {
      this.navigating = false;
    }).catch(err => {
      console.error('Erro ao navegar:', err);
      this.navigating = false;
    });
  }

  editSession(id: number, event: Event): void {
    event.stopPropagation();
    this.router.navigate(['/sessions/edit', id]);
  }

  deleteSession(id: number, event: Event): void {
    event.stopPropagation();
    if (confirm('Deseja excluir este treino?')) {
      this.sessionService.delete(id).subscribe({
        next: () => this.loadSessions(),
        error: () => alert('Erro ao excluir treino')
      });
    }
  }

  getTotalVolume(session: WorkoutSession): number {
    let total = 0;
    session.loggedExercises.forEach(ex => {
      ex.sets.forEach(set => {
        total += (set.weight * set.repetitions);
      });
    });
    return total;
  }
}

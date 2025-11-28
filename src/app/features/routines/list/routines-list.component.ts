import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RoutineService } from '../../../core/services/routine.service';
import { WorkoutRoutine } from '../../../core/models/routine.model';

@Component({
  selector: 'app-routines-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './routines-list.component.html',
  styleUrls: ['./routines-list.component.scss']
})
export class RoutinesListComponent implements OnInit {
  routines: WorkoutRoutine[] = [];
  loading = true;
  navigating = false;

  constructor(
    private routineService: RoutineService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadRoutines();
  }

  loadRoutines(): void {
    this.loading = true;
    this.cdr.detectChanges();

    this.routineService.getAll().subscribe({
      next: (data) => {
        this.routines = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  createRoutine(): void {
    this.router.navigate(['/routines/new']);
  }

  viewRoutine(id: number, event?: Event): void {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (this.navigating) return;
    this.navigating = true;
    // Navega para edição ao invés de visualização
    this.router.navigate(['/routines/edit', id]).then(() => {
      this.navigating = false;
    }).catch(err => {
      console.error('Erro ao navegar:', err);
      this.navigating = false;
    });
  }

  editRoutine(id: number, event: Event): void {
    event.stopPropagation();
    this.router.navigate(['/routines/edit', id]);
  }

  deleteRoutine(id: number, event: Event): void {
    event.stopPropagation();
    if (confirm('Deseja excluir esta rotina?')) {
      this.routineService.delete(id).subscribe({
        next: () => this.loadRoutines(),
        error: () => alert('Erro ao excluir rotina')
      });
    }
  }
}

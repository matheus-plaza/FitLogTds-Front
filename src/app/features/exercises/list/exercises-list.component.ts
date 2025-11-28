import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExerciseService } from '../../../core/services/exercise.service';
import { Exercise } from '../../../core/models/exercise.model';

@Component({
  selector: 'app-exercises-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './exercises-list.component.html',
  styleUrls: ['./exercises-list.component.scss']
})
export class ExercisesListComponent implements OnInit {
  exercises: Exercise[] = [];
  filteredExercises: Exercise[] = [];
  searchTerm = '';
  loading = true;

  constructor(
    private exerciseService: ExerciseService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadExercises();
  }

  loadExercises(): void {
    this.loading = true;
    this.cdr.detectChanges();

    this.exerciseService.getAll().subscribe({
      next: (data) => {
        this.exercises = data;
        this.filteredExercises = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  filterExercises(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredExercises = this.exercises.filter(ex =>
      ex.name.toLowerCase().includes(term) ||
      ex.muscleGroup.toLowerCase().includes(term)
    );
  }

  createExercise(): void {
    this.router.navigate(['/exercises/new']);
  }

  editExercise(id: number): void {
    this.router.navigate(['/exercises/edit', id]);
  }

  deleteExercise(id: number): void {
    if (confirm('Deseja excluir este exercício?')) {
      this.exerciseService.delete(id).subscribe({
        next: () => this.loadExercises(),
        error: () => alert('Erro ao excluir exercício')
      });
    }
  }

  getMuscleGroupColor(muscleGroup: string): string {
    const colors: { [key: string]: string } = {
      'peito': '#ef4444',
      'costas': '#3b82f6',
      'pernas': '#10b981',
      'ombros': '#f59e0b',
      'bíceps': '#8b5cf6',
      'tríceps': '#ec4899',
      'abdômen': '#06b6d4',
      'abdomen': '#06b6d4',
      'glúteos': '#f97316',
      'gluteos': '#f97316',
      'panturrilha': '#14b8a6',
      'antebraço': '#6366f1',
      'antebraco': '#6366f1',
      'trapézio': '#84cc16',
      'trapezio': '#84cc16',
      'lombar': '#a855f7',
      'quadríceps': '#22c55e',
      'quadriceps': '#22c55e',
      'posterior': '#0ea5e9',
      'cardio': '#ef4444'
    };

    return colors[muscleGroup.toLowerCase()] || '#667eea';
  }
}

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RoutineService } from '../../../core/services/routine.service';
import { ExerciseService } from '../../../core/services/exercise.service';
import { Exercise } from '../../../core/models/exercise.model';

@Component({
  selector: 'app-routine-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './routine-form.component.html',
  styleUrls: ['./routine-form.component.scss']
})
export class RoutineFormComponent implements OnInit {
  routineForm: FormGroup;
  isEditing = false;
  routineId: number | null = null;
  loading = false;
  
  availableExercises: Exercise[] = [];
  selectedExercises: Set<number> = new Set();

  constructor(
    private fb: FormBuilder,
    private routineService: RoutineService,
    private exerciseService: ExerciseService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.routineForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(1)]],
      description: ['']
    });
  }

  ngOnInit(): void {
    this.loadExercises();
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditing = true;
        this.routineId = +params['id'];
        this.loadRoutine();
      }
    });
  }

  loadExercises(): void {
    this.exerciseService.getAll().subscribe({
      next: (data) => this.availableExercises = data
    });
  }

  loadRoutine(): void {
    if (this.routineId) {
      this.routineService.getById(this.routineId).subscribe({
        next: (routine) => {
          this.routineForm.patchValue({
            name: routine.name,
            description: routine.description
          });
          routine.exercises.forEach(ex => this.selectedExercises.add(ex.id));
        }
      });
    }
  }

  toggleExercise(exerciseId: number): void {
    if (this.selectedExercises.has(exerciseId)) {
      this.selectedExercises.delete(exerciseId);
    } else {
      this.selectedExercises.add(exerciseId);
    }
  }

  isSelected(exerciseId: number): boolean {
    return this.selectedExercises.has(exerciseId);
  }

  onSubmit(): void {
    if (this.routineForm.valid) {
      this.loading = true;
      const data = {
        ...this.routineForm.value,
        exerciseIds: Array.from(this.selectedExercises)
      };

      const request = this.isEditing
        ? this.routineService.update(this.routineId!, data)
        : this.routineService.create(data);

      request.subscribe({
        next: () => {
          alert(this.isEditing ? 'Rotina atualizada!' : 'Rotina criada!');
          this.router.navigate(['/routines']);
        },
        error: () => {
          this.loading = false;
          alert('Erro ao salvar rotina');
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/routines']);
  }
}


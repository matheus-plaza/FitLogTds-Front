import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ExerciseService } from '../../../core/services/exercise.service';

@Component({
  selector: 'app-exercise-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './exercise-form.component.html',
  styleUrls: ['./exercise-form.component.scss']
})
export class ExerciseFormComponent implements OnInit {
  exerciseForm: FormGroup;
  isEditing = false;
  exerciseId: number | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private exerciseService: ExerciseService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.exerciseForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      muscleGroup: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditing = true;
        this.exerciseId = +params['id'];
        this.loadExercise();
      }
    });
  }

  loadExercise(): void {
    if (this.exerciseId) {
      this.exerciseService.getById(this.exerciseId).subscribe({
        next: (exercise) => {
          this.exerciseForm.patchValue({
            name: exercise.name,
            muscleGroup: exercise.muscleGroup
          });
        }
      });
    }
  }

  onSubmit(): void {
    if (this.exerciseForm.valid) {
      this.loading = true;
      const data = this.exerciseForm.value;

      const request = this.isEditing
        ? this.exerciseService.update(this.exerciseId!, data)
        : this.exerciseService.create(data);

      request.subscribe({
        next: () => {
          alert(this.isEditing ? 'Exercício atualizado!' : 'Exercício criado!');
          this.router.navigate(['/exercises']);
        },
        error: () => {
          this.loading = false;
          alert('Erro ao salvar exercício');
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/exercises']);
  }
}


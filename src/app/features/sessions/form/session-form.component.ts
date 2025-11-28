import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SessionService } from '../../../core/services/session.service';
import { RoutineService } from '../../../core/services/routine.service';
import { ExerciseService } from '../../../core/services/exercise.service';
import { WorkoutRoutine } from '../../../core/models/routine.model';
import { Exercise } from '../../../core/models/exercise.model';

@Component({
  selector: 'app-session-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './session-form.component.html',
  styleUrls: ['./session-form.component.scss']
})
export class SessionFormComponent implements OnInit {
  sessionForm: FormGroup;
  isEditing = false;
  sessionId: number | null = null;
  loading = false;

  routines: WorkoutRoutine[] = [];
  allExercises: Exercise[] = [];

  constructor(
    private fb: FormBuilder,
    private sessionService: SessionService,
    private routineService: RoutineService,
    private exerciseService: ExerciseService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.sessionForm = this.fb.group({
      sessionDate: [new Date().toISOString().split('T')[0], Validators.required],
      durationInMinutes: [60, Validators.required],
      notes: [''],
      workoutRoutineId: [null],
      loggedExercises: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.loadRoutines();
    this.loadExercises();
    
    this.route.params.subscribe(params => {
      if (params['id'] && !this.route.snapshot.url.some(segment => segment.path === 'edit')) {
        // View mode - not implemented in this version
      } else if (params['id']) {
        this.isEditing = true;
        this.sessionId = +params['id'];
        this.loadSession();
      }
    });
  }

  get loggedExercises(): FormArray {
    return this.sessionForm.get('loggedExercises') as FormArray;
  }

  loadRoutines(): void {
    this.routineService.getAll().subscribe({
      next: (data) => this.routines = data
    });
  }

  loadExercises(): void {
    this.exerciseService.getAll().subscribe({
      next: (data) => this.allExercises = data
    });
  }

  loadSession(): void {
    if (this.sessionId) {
      this.sessionService.getById(this.sessionId).subscribe({
        next: (session) => {
          this.sessionForm.patchValue({
            sessionDate: session.sessionDate,
            durationInMinutes: session.durationInMinutes,
            notes: session.notes
          });
          
          session.loggedExercises.forEach(ex => {
            this.addExerciseFromData(ex.exercise.id, ex.sets);
          });
        }
      });
    }
  }

  addExercise(): void {
    const exerciseGroup = this.fb.group({
      exerciseId: [null, Validators.required],
      sets: this.fb.array([this.createSet(1)])
    });
    this.loggedExercises.push(exerciseGroup);
  }

  addExerciseFromData(exerciseId: number, sets: any[]): void {
    const setsArray = this.fb.array(
      sets.map((set, index) => this.fb.group({
        setNumber: [set.setNumber || index + 1],
        repetitions: [set.repetitions, Validators.required],
        weight: [set.weight, Validators.required],
        notes: [set.notes || '']
      }))
    );

    const exerciseGroup = this.fb.group({
      exerciseId: [exerciseId, Validators.required],
      sets: setsArray
    });

    this.loggedExercises.push(exerciseGroup);
  }

  removeExercise(index: number): void {
    this.loggedExercises.removeAt(index);
  }

  getSets(exerciseIndex: number): FormArray {
    return this.loggedExercises.at(exerciseIndex).get('sets') as FormArray;
  }

  createSet(setNumber: number): FormGroup {
    return this.fb.group({
      setNumber: [setNumber],
      repetitions: [null, Validators.required],
      weight: [null, Validators.required],
      notes: ['']
    });
  }

  addSet(exerciseIndex: number): void {
    const sets = this.getSets(exerciseIndex);
    const newSetNumber = sets.length + 1;
    sets.push(this.createSet(newSetNumber));
  }

  removeSet(exerciseIndex: number, setIndex: number): void {
    this.getSets(exerciseIndex).removeAt(setIndex);
  }

  getExerciseName(exerciseId: number): string {
    const exercise = this.allExercises.find(ex => ex.id === exerciseId);
    return exercise ? exercise.name : 'Selecione um exercício';
  }

  onSubmit(): void {
    if (this.sessionForm.valid) {
      this.loading = true;
      const data = this.sessionForm.value;

      const request = this.isEditing
        ? this.sessionService.update(this.sessionId!, data)
        : this.sessionService.create(data);

      request.subscribe({
        next: () => {
          alert(this.isEditing ? 'Treino atualizado!' : 'Treino registrado!');
          this.router.navigate(['/sessions']);
        },
        error: () => {
          this.loading = false;
          alert('Erro ao salvar treino');
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/sessions']);
  }
}


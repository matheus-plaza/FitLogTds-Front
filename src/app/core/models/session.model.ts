import { Exercise } from './exercise.model';

export interface ExerciseSet {
  id?: number;
  setNumber: number;
  repetitions: number;
  weight: number;
  notes?: string;
}

export interface LoggedExercise {
  id?: number;
  exercise: Exercise;
  sets: ExerciseSet[];
}

export interface WorkoutSession {
  id: number;
  sessionDate: string;
  durationInMinutes: number;
  notes?: string;
  workoutRoutineId?: number;
  loggedExercises: LoggedExercise[];
}


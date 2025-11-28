import { Exercise } from './exercise.model';

export interface WorkoutRoutine {
  id: number;
  name: string;
  description?: string;
  exercises: Exercise[];
}


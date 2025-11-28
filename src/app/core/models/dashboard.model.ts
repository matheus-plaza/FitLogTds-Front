export interface RoutineDistribution {
  routineName: string;
  workoutCount: number;
  averageDurationInMinutes: number;
}

export interface ExerciseProgress {
  exerciseName: string;
  personalRecord: number;
  lastWeight: number;
  lastDate: string;
}

export interface Dashboard {
  workoutsLast30Days: number;
  totalVolumeLast30Days: number;
  routineDistribution: RoutineDistribution[];
  exerciseProgress: ExerciseProgress[];
}


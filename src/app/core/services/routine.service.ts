import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WorkoutRoutine } from '../models/routine.model';

@Injectable({
  providedIn: 'root'
})
export class RoutineService {
  private apiUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getAll(): Observable<WorkoutRoutine[]> {
    return this.http.get<WorkoutRoutine[]>(`${this.apiUrl}/routines`);
  }

  getById(id: number): Observable<WorkoutRoutine> {
    return this.http.get<WorkoutRoutine>(`${this.apiUrl}/routines/${id}`);
  }

  create(routine: Partial<WorkoutRoutine & { exerciseIds: number[] }>): Observable<WorkoutRoutine> {
    return this.http.post<WorkoutRoutine>(`${this.apiUrl}/routines`, routine);
  }

  update(id: number, routine: Partial<WorkoutRoutine & { exerciseIds: number[] }>): Observable<WorkoutRoutine> {
    return this.http.put<WorkoutRoutine>(`${this.apiUrl}/routines/${id}`, routine);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/routines/${id}`);
  }
}


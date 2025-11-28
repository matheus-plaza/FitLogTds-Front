import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },
  {
    path: 'exercises',
    loadComponent: () => import('./features/exercises/list/exercises-list.component').then(m => m.ExercisesListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'exercises/new',
    loadComponent: () => import('./features/exercises/form/exercise-form.component').then(m => m.ExerciseFormComponent),
    canActivate: [authGuard]
  },
  {
    path: 'exercises/edit/:id',
    loadComponent: () => import('./features/exercises/form/exercise-form.component').then(m => m.ExerciseFormComponent),
    canActivate: [authGuard]
  },
  {
    path: 'routines',
    loadComponent: () => import('./features/routines/list/routines-list.component').then(m => m.RoutinesListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'routines/new',
    loadComponent: () => import('./features/routines/form/routine-form.component').then(m => m.RoutineFormComponent),
    canActivate: [authGuard]
  },
  {
    path: 'routines/edit/:id',
    loadComponent: () => import('./features/routines/form/routine-form.component').then(m => m.RoutineFormComponent),
    canActivate: [authGuard]
  },
  {
    path: 'sessions',
    loadComponent: () => import('./features/sessions/list/sessions-list.component').then(m => m.SessionsListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'sessions/new',
    loadComponent: () => import('./features/sessions/form/session-form.component').then(m => m.SessionFormComponent),
    canActivate: [authGuard]
  },
  {
    path: 'sessions/edit/:id',
    loadComponent: () => import('./features/sessions/form/session-form.component').then(m => m.SessionFormComponent),
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '/dashboard' }
];

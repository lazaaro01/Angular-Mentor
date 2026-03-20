import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';
import { MainLayoutComponent } from '../../layouts/main/main-layout';
import { AuthLayoutComponent } from '../../layouts/auth/auth-layout';

export const routes: Routes = [
  {
    path: 'auth',
    component: AuthLayoutComponent,
    children: [
      {
        path: 'login',
        loadComponent: () => import('../../features/auth/login').then(m => m.LoginComponent),
        title: 'Login | MentorHub'
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' }
    ]
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('../../features/dashboard/dashboard').then(m => m.DashboardComponent),
        title: 'Dashboard | MentorHub'
      },
      {
        path: 'mentors',
        title: 'Explorar Mentores | MentorHub',
        children: [
          {
            path: '',
            loadComponent: () => import('../../features/mentors/mentors-list').then(m => m.MentorsListComponent),
          },
          {
            path: 'book/:id',
            loadComponent: () => import('../../features/mentors/booking').then(m => m.BookingComponent),
            title: 'Agendar Sessão | MentorHub'
          }
        ]
      },
      {
        path: 'schedule',
        loadComponent: () => import('../../features/appointments/schedule').then(m => m.ScheduleComponent),
        title: 'Minha Agenda | MentorHub'
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];

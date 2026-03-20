import { Injectable, inject, signal, computed } from '@angular/core';
import { Appointment } from '../models/models';
import { StorageService } from './storage.service';
import { Observable, of, tap, delay } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private readonly storage = inject(StorageService);
  private readonly STORAGE_KEY = 'appointments';

  // State using Signals
  private _appointments = signal<Appointment[]>(this.storage.getItem<Appointment[]>(this.STORAGE_KEY) || []);
  
  // Expose signal as readonly
  appointments = this._appointments.asReadonly();

  getAppointmentsByStudent(studentId: string): Observable<Appointment[]> {
    const list = this._appointments().filter(a => a.studentId === studentId);
    return of(list).pipe(delay(600));
  }

  createAppointment(appointment: Appointment): Observable<Appointment> {
    const current = this._appointments();
    const updated = [...current, appointment];
    this.updateState(updated);
    
    return of(appointment).pipe(delay(1000));
  }

  cancelAppointment(appointmentId: string): Observable<boolean> {
    const updated = this._appointments().filter(a => a.id !== appointmentId);
    this.updateState(updated);
    
    return of(true).pipe(delay(500));
  }

  private updateState(newAppointments: Appointment[]): void {
    this._appointments.set(newAppointments);
    this.storage.setItem(this.STORAGE_KEY, newAppointments);
  }
}

import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable, interval, Subscription } from 'rxjs';
import { map, takeWhile } from 'rxjs/operators';

export interface CountdownTime {
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  formattedHours: string;
  formattedMinutes: string;
  formattedSeconds: string;
}

@Injectable({
  providedIn: 'root'
})
export class CountdownService implements OnDestroy {
  private initialTotalSeconds = 8 * 3600 + 34 * 60 + 17; // 8:34:17
  private countdownSubject = new BehaviorSubject<CountdownTime>(this.calculateTime(this.initialTotalSeconds));
  private subscription: Subscription | null = null;

  constructor() {
    this.startCountdown();
  }

  private calculateTime(totalSeconds: number): CountdownTime {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
      hours,
      minutes,
      seconds,
      totalSeconds,
      formattedHours: this.padZero(hours),
      formattedMinutes: this.padZero(minutes),
      formattedSeconds: this.padZero(seconds)
    };
  }

  private padZero(num: number): string {
    return String(num).padStart(2, '0');
  }

  startCountdown(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    let currentTotal = this.initialTotalSeconds;

    this.subscription = interval(1000)
      .pipe(
        takeWhile(() => currentTotal > 0),
        map(() => {
          currentTotal--;
          return this.calculateTime(currentTotal);
        })
      )
      .subscribe({
        next: (time) => this.countdownSubject.next(time),
        complete: () => {
          // Reiniciar quando chegar a zero (opcional)
          currentTotal = this.initialTotalSeconds;
          this.startCountdown();
        }
      });
  }

  getCountdown(): Observable<CountdownTime> {
    return this.countdownSubject.asObservable();
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
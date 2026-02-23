import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { CountdownService, CountdownTime } from '../../services/countdown';

@Component({
  selector: 'app-promo-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './promo-banner.html',
  styleUrls: ['./promo-banner.css']
})
export class PromoBannerComponent implements OnInit, OnDestroy {
  countdownTime: CountdownTime | null = null;
  private subscription: Subscription | null = null;

  constructor(private countdownService: CountdownService) {}

  ngOnInit(): void {
    this.subscription = this.countdownService.getCountdown().subscribe(
      (time: CountdownTime) => this.countdownTime = time
    );
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  viewOffers(): void {
    console.log('Visualizando ofertas da promoção');
  }
}

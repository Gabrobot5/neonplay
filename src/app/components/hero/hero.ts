import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.html',
  styleUrls: ['./hero.css']
})
export class HeroComponent {
  constructor(private router: Router) {}

  exploreStore(): void {
    this.router.navigate(['/store']);
  }

  viewOffers(): void {
    this.router.navigate(['/promotions']);
  }
}

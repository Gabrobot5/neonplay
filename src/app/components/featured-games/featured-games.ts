import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { GameService } from '../../services/game';
import { Game } from '../../models/game';

@Component({
  selector: 'app-featured-games',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './featured-games.html',
  styleUrls: ['./featured-games.css']
})
export class FeaturedGamesComponent implements OnInit {
  games: Game[] = [];

  constructor(private gameService: GameService) {}

  ngOnInit(): void {
    this.games = this.gameService.getFeaturedGames();
  }

  addToCart(game: Game): void {
    console.log('Adicionando ao carrinho:', game.title);
  }

  getBadgeClass(badgeType: string): string {
    switch(badgeType) {
      case 'hot': return 'badge-hot';
      case 'new': return 'badge-new';
      case 'sale': return 'badge-sale';
      default: return '';
    }
  }

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i + 1);
  }
}

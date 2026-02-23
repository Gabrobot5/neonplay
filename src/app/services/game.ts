import { Injectable } from '@angular/core';
import { Game, GameModel } from '../models/game';  // ← CORRIGIDO: sem .model
import { Category, CategoryModel } from '../models/category';  // ← CORRIGIDO: sem .model

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private games: Game[] = [
    new GameModel(
      1,
      'SHADOW REALM',
      'RPG • AÇÃO • AVENTURA',
      'RPG',
      89.90,
      4.9,
      1250,
      '⚔️',
      149.90,
      { type: 'hot', text: '🔥 HOT' }
    ),
    new GameModel(
      2,
      'GALAXY CONQUEST',
      'ESTRATÉGIA • SCI-FI',
      'AÇÃO',
      119.90,
      4.5,
      890,
      '🌌',
      undefined,
      { type: 'new', text: '✦ NOVO' }
    ),
    new GameModel(
      3,
      'DEAD SILENCE 3',
      'TERROR • SURVIVAL',
      'TERROR',
      29.90,
      4.8,
      2100,
      '👻',
      99.90,
      { type: 'sale', text: '-70% OFF' }
    ),
    new GameModel(
      4,
      'TURBO RACE X',
      'CORRIDA • MULTIPLAYER',
      'CORRIDA',
      49.90,
      4.3,
      560,
      '🏎️',
      undefined,
      { type: 'hot', text: '🔥 HOT' }
    )
  ];

  private categories: Category[] = [
    new CategoryModel(1, 'RPG', '⚔️', 428),
    new CategoryModel(2, 'AÇÃO', '🔫', 612),
    new CategoryModel(3, 'CORRIDA', '🏎️', 184),
    new CategoryModel(4, 'ESPORTE', '⚽', 236),
    new CategoryModel(5, 'PUZZLE', '🧩', 310),
    new CategoryModel(6, 'TERROR', '👻', 142)
  ];

  constructor() {}

  getGames(): Game[] {
    return this.games;
  }

  getFeaturedGames(): Game[] {
    return this.games;
  }

  getGameById(id: number): Game | undefined {
    return this.games.find(game => game.id === id);
  }

  getCategories(): Category[] {
    return this.categories;
  }

  getGamesByCategory(categoryId: number): Game[] {
    const category = this.categories.find(c => c.id === categoryId);
    if (category) {
      return this.games.filter(game => game.category === category.name);
    }
    return [];
  }
}
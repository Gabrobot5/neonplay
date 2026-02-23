import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../services/game';
import { Category } from '../../models/category';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories.html',
  styleUrls: ['./categories.css']
})
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];

  constructor(private gameService: GameService) {}

  ngOnInit(): void {
    this.categories = this.gameService.getCategories();
  }

  selectCategory(categoryId: number): void {
    console.log('Categoria selecionada:', categoryId);
  }
}

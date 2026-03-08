import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';
import { HeaderComponent } from '../../components/header/header';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, HeaderComponent],
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.css']
})
export class ProductFormComponent implements OnInit {
  form: FormGroup;
  isEditing = false;
  productId: number | null = null;
  isSubmitting = false;
  successMsg = '';
  errorMsg = '';

  categories = ['RPG', 'AÇÃO', 'CORRIDA', 'ESPORTE', 'PUZZLE', 'TERROR'];
  badgeTypes = [
    { value: '', label: 'Sem badge' },
    { value: 'hot', label: '🔥 HOT' },
    { value: 'new', label: '✦ NOVO' },
    { value: 'sale', label: '% OFERTA' }
  ];
  icons = ['⚔️', '🌌', '👻', '🏎️', '🧩', '⚽', '🔫', '🎮', '🏆', '💥'];

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      genre: ['', Validators.required],
      category: ['', Validators.required],
      currentPrice: ['', [Validators.required, Validators.min(0.01)]],
      originalPrice: [''],
      rating: ['', [Validators.required, Validators.min(0), Validators.max(5)]],
      ratingCount: ['', [Validators.required, Validators.min(0)]],
      imageIcon: ['🎮', Validators.required],
      badgeType: [''],
      badgeText: ['']
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditing = true;
      this.productId = Number(id);
      this.productService.getProductById(this.productId).subscribe({
        next: (product) => this.fillForm(product),
        error: () => this.errorMsg = 'Produto não encontrado.'
      });
    }
  }

  fillForm(product: Product): void {
    this.form.patchValue({
      title: product.title,
      genre: product.genre,
      category: product.category,
      currentPrice: product.currentPrice,
      originalPrice: product.originalPrice || '',
      rating: product.rating,
      ratingCount: product.ratingCount,
      imageIcon: product.imageIcon,
      badgeType: product.badge?.type || '',
      badgeText: product.badge?.text || ''
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMsg = '';

    const val = this.form.value;
    const product: Product = {
      title: val.title.toUpperCase(),
      genre: val.genre.toUpperCase(),
      category: val.category,
      currentPrice: Number(val.currentPrice),
      originalPrice: val.originalPrice ? Number(val.originalPrice) : null,
      rating: Number(val.rating),
      ratingCount: Number(val.ratingCount),
      imageIcon: val.imageIcon,
      badge: val.badgeType ? { type: val.badgeType, text: val.badgeText || val.badgeType.toUpperCase() } : undefined
    };

    if (this.isEditing && this.productId) {
      this.productService.updateProduct(this.productId, product).subscribe({
        next: () => {
          this.successMsg = 'Produto atualizado com sucesso!';
          this.isSubmitting = false;
          setTimeout(() => this.router.navigate(['/products']), 1500);
        },
        error: () => {
          this.errorMsg = 'Erro ao atualizar produto.';
          this.isSubmitting = false;
        }
      });
    } else {
      this.productService.createProduct(product).subscribe({
        next: () => {
          this.successMsg = 'Produto cadastrado com sucesso!';
          this.isSubmitting = false;
          setTimeout(() => this.router.navigate(['/products']), 1500);
        },
        error: () => {
          this.errorMsg = 'Erro ao cadastrar produto.';
          this.isSubmitting = false;
        }
      });
    }
  }

  get f() { return this.form.controls; }
}

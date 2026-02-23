import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  newsletterEmail = '';

  onNewsletterSubmit(): void {
    if (this.newsletterEmail) {
      console.log('Newsletter signup:', this.newsletterEmail);
      alert('Inscrição realizada com sucesso!');
      this.newsletterEmail = '';
    }
  }
}

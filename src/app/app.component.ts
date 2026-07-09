import { Component, inject } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatToolbarModule, MatButtonModule, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'angular-tech-exercise';

  private router = inject(Router);

  goToContacts() {
    // Perform logic here...
    this.router.navigate(['/contacts']);
  }

  goToProfile() {
    // Perform logic here...
    this.router.navigate(['/profile']);
  }
}

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Connexion</h2>
    <form (ngSubmit)="login()">
      <label>
        Email
        <input [(ngModel)]="email" name="email" />
      </label>
      <label>
        Mot de passe
        <input type="password" [(ngModel)]="password" name="password" />
      </label>
      <button type="submit">Se connecter</button>
    </form>
  `,
  styles: ``
})
export class Login {
  email = '';
  password = '';

  login() {
    console.log('login', this.email);
  }
}

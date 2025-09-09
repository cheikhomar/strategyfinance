import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Inscription</h2>
    <form (ngSubmit)="register()">
      <label>Prénom <input [(ngModel)]="firstName" name="firstName" /></label>
      <label>Nom <input [(ngModel)]="lastName" name="lastName" /></label>
      <label>Email <input [(ngModel)]="email" name="email" /></label>
      <label>Téléphone <input [(ngModel)]="phone" name="phone" /></label>
      <label>Mot de passe <input type="password" [(ngModel)]="password" name="password" /></label>
      <button type="submit">Créer le compte</button>
    </form>
  `,
  styles: ``
})
export class Register {
  firstName = '';
  lastName = '';
  email = '';
  phone = '';
  password = '';

  register() {
    console.log('register', {
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      phone: this.phone
    });
  }
}

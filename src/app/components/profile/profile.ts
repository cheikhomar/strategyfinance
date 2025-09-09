import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/user';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Profil</h2>
    <form (ngSubmit)="save()">
      <label>Prénom <input [(ngModel)]="user.firstName" name="firstName" /></label>
      <label>Nom <input [(ngModel)]="user.lastName" name="lastName" /></label>
      <label>Email <input [(ngModel)]="user.email" name="email" /></label>
      <label>Téléphone <input [(ngModel)]="user.phone" name="phone" /></label>
      <button type="submit">Sauvegarder</button>
    </form>
  `,
  styles: ``
})
export class Profile {
  user: User = {
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  };

  save() {
    console.log('save profile', this.user);
  }
}

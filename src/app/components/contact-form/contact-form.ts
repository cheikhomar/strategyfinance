import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Contact } from '../../models/contact';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Nouveau contact</h2>
    <form (ngSubmit)="save()">
      <label>Prénom <input [(ngModel)]="contact.firstName" name="firstName" /></label>
      <label>Nom <input [(ngModel)]="contact.lastName" name="lastName" /></label>
      <label>Pseudo <input [(ngModel)]="contact.nickname" name="nickname" /></label>
      <label>Téléphone <input [(ngModel)]="contact.phone" name="phone" /></label>
      <button type="submit">Enregistrer</button>
    </form>
  `,
  styles: ``
})
export class ContactForm {
  contact: Contact = {
    firstName: '',
    lastName: '',
    phone: ''
  };

  save() {
    console.log('save contact', this.contact);
  }
}

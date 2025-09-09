import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { Contact } from '../../models/contact';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [NgFor],
  template: `
    <h2>Contacts</h2>
    <ul>
      <li *ngFor="let c of contacts">
        {{ c.firstName }} {{ c.lastName }} - {{ c.phone }}
      </li>
    </ul>
  `,
  styles: ``
})
export class ContactList {
  contacts: Contact[] = [];
}

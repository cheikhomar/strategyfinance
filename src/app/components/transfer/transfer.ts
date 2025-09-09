import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Transfert</h2>
    <form (ngSubmit)="send()">
      <label>Destinataire (ID) <input [(ngModel)]="toUserId" name="toUserId" /></label>
      <label>Montant <input type="number" [(ngModel)]="amount" name="amount" /></label>
      <button type="submit">Envoyer</button>
    </form>
  `,
  styles: ``
})
export class Transfer {
  toUserId = 0;
  amount = 0;

  send() {
    console.log('transfer', this.toUserId, this.amount);
  }
}

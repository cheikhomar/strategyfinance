import { Component } from '@angular/core';
import { NgFor, DatePipe } from '@angular/common';
import { Transaction } from '../../models/transaction';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [NgFor, DatePipe],
  template: `
    <h2>Transactions</h2>
    <ul>
      <li *ngFor="let t of transactions">
        {{ t.date | date:'short' }} - {{ t.amount }} - {{ t.status }}
      </li>
    </ul>
  `,
  styles: ``
})
export class TransactionList {
  transactions: Transaction[] = [];
}

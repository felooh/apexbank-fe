import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { DataService } from 'src/app/core/services/data.service';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [ CommonModule, CurrencyPipe, ],
  templateUrl: './accounts.component.html',
  styleUrl: './accounts.component.css'
})
export class AccountsComponent {
  accounts = inject(DataService).accountz;

  get totalAssets() {
    return this.accounts.reduce((sum, card) => sum + card.balance, 0);
  }

  get totalCredit() {
    return this.accounts.reduce((sum, card) => sum + (card.balance < 0 ? Math.abs(card.balance) : 0), 0);
  }

} 
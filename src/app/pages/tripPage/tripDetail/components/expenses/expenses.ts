import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-expenses',
  imports: [],
  templateUrl: './expenses.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Expenses {}

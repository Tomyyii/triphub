import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-needs-list',
  imports: [],
  templateUrl: './needsList.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NeedsList {}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-weather',
  imports: [],
  templateUrl: './weather.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Weather {}

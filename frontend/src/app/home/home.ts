import { Component, inject } from '@angular/core';
import { Data } from '../dataservice/data';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  readonly data = inject(Data);
  protected items = toSignal(this.data.getData(), { initialValue: [] });
}

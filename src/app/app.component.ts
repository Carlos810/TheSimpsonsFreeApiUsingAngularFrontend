import { Component , signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Characters } from "./components/characters/characters";

@Component({
  selector: 'app-root',
  imports: [ Characters],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  protected readonly title = signal('The simpsons API');
}

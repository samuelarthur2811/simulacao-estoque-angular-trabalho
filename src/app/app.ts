import { Component } from '@angular/core';
import { Header} from './components/header/header';
import { ProductFormComponent } from './components/product-form/product-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, ProductFormComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'meu-projeto';
}

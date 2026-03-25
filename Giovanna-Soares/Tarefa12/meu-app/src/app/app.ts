import { Component } from '@angular/core';
import { FormularioComponent } from './formulario/formulario'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormularioComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'meu-app';
}
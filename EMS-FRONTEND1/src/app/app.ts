import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { Employee } from './Pages/Components/employee/employee';



@Component({
  selector: 'app-root',
  imports: [  ButtonModule,Employee],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('EMS-FRONTEND1');
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { IonicModule } from '@ionic/angular'; 
import { CirculoComponent } from '../circulo/circulo.component';
import { TrianguloComponent } from '../triangulo/triangulo.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  
  imports: [IonicModule, CommonModule, CirculoComponent, TrianguloComponent],
})
export class HomePage {
  
  figuraSeleccionada: string = ''; 

  constructor() {}

  
  manejarSeleccion(event: any) {
    this.figuraSeleccionada = event.detail.value;
  }
}
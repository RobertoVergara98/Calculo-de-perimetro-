import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Circulo } from '../models/circulo'; 

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class CirculoComponent  implements OnInit {
  radioInput: string = '';
  resultado: string = '';

  constructor() { }
  ngOnInit() {}

  calcular() {
    const radio = parseFloat(this.radioInput);
    
    if (!isNaN(radio) && radio > 0) {
      const circulo = new Circulo(radio);
      
      this.resultado = `El perímetro es ${circulo.calcularPerimetro().toFixed(2)} cm`;
    } else {
      this.resultado = 'Ingrese un radio válido';
    }
  }
}
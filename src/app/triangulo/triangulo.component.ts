import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TrianguloEscaleno } from '../models/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class TrianguloComponent  implements OnInit {
  ladoA: string = '';
  ladoB: string = '';
  ladoC: string = '';
  resultado: string = '';

  constructor() { }
  ngOnInit() {}

  calcular() {
    const a = parseFloat(this.ladoA);
    const b = parseFloat(this.ladoB);
    const c = parseFloat(this.ladoC);

    if (!isNaN(a) && !isNaN(b) && !isNaN(c)) {
      const triangulo = new TrianguloEscaleno(a, b, c);
      this.resultado = `El perímetro es ${triangulo.calcularPerimetro()} cm`;
    } else {
      this.resultado = 'Ingrese todos los lados correctamente';
    }
  }
}
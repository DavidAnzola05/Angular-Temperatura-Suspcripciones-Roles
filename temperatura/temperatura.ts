import { Component } from '@angular/core';

@Component({
  selector: 'app-temperatura',
  standalone: false,
  templateUrl: './temperatura.html',
  styleUrl: './temperatura.css',
})
export class Temperatura {
  temperatur?: number;
  mensaje: string = "";

  medirTemperatura(temperatur: number) {
    if (temperatur == 0) {
      this.mensaje = "Temperatura no válida";
    } else if (temperatur < 15) {
      this.mensaje = "Temperatura baja";
    } else if (temperatur == 20) {
      this.mensaje = "Temperatura media";
    } else if (temperatur > 30) {
      this.mensaje = "Temperatura alta";
    } else {
      this.mensaje = "Temperatura normal";
    }
  }
}
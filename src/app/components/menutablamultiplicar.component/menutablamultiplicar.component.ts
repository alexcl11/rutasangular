import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-menutablamultiplicar',
  standalone: false,
  templateUrl: './menutablamultiplicar.component.html',
  styleUrl: './menutablamultiplicar.component.css',
})
export class MenutablamultiplicarComponent{
  public numeros: Set<number>;

  constructor(){
    this.numeros = this.generarNumerosAleatorios();
  }


  generarNumerosAleatorios(): Set<number>{
    let aux = new Set<number>
    for (let i = 0; i < 9; i++) {
      aux.add(Math.trunc(Math.random()*10))      
    }
    return aux
  }

}

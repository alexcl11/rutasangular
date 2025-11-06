import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';

@Component({
  selector: 'app-tablamultiplicarrouting',
  standalone: false,
  templateUrl: './tablamultiplicarrouting.component.html',
  styleUrl: './tablamultiplicarrouting.component.css',
})
export class TablamultiplicarroutingComponent implements OnInit{

  public numero!: number;
  public operaciones!: Array<number>;
  constructor(private _activateRoute: ActivatedRoute){
    
  }

  ngOnInit():void{
    this._activateRoute.params.subscribe((parametros: Params) => {
      this.numero = parametros['numero']
      this.generarTabla(this.numero)
    })
  }

  generarTabla(num:number):void{
    let aux = []
    for (let i = 1; i <= 10; i++) {
      aux.push(num*i)      
    }
    this.operaciones = aux
  }

}

import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';

@Component({
  selector: 'app-numero.doble.component',
  standalone: false,
  templateUrl: './numero.doble.component.html',
  styleUrl: './numero.doble.component.css',
})

export class NumeroDobleComponent implements OnInit{
  @ViewChild("cajanumero")numParam!: ElementRef
  public numero!: number;
  public numeroDoble: number

  constructor(private _activateRoute: ActivatedRoute, private _router:Router){
    this.numeroDoble = 0;
  }
  ngOnInit(): void{
    // AQUI ES DONDE NOS SUSCRIBIMOS A LOS PARAMETROS
    this._activateRoute.params.subscribe((parametros: Params) => {
      // DENTRO DE PARAMS ES DONDE RECIBIMOS LOS PARAMETROS POR SU :name
      // LA SINTAXIS PARA RECUPERAR LOS PARAMETROS ES params['PARAMETER NAME']
      // EN ESTE EJEMPLO, EL PARAMETRO ES OPCIONAL
      if (parametros['numero']) {
        this.numero = parseInt(parametros['numero'])
        this.numeroDoble = this.numero*2
      }
    })
  }

  goToHome() : void {
    this._router.navigate(['/'])
  }

  enviarParametros():void{
    let numero = parseInt(this.numParam.nativeElement.value)
    this._router.navigate(["/numerodoble", numero])
  }

}

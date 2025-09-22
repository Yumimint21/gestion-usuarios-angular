import { Component } from '@angular/core';

@Component({
  selector: 'app-estructuras',
  templateUrl: './estructuras.component.html',
  styleUrls: ['./estructuras.component.scss']
})
export class EstructurasComponent {
  mostrarParrafo: boolean = false;
  listaItems: string[] = ['Ítem 1', 'Ítem 2', 'Ítem 3', 'Ítem 4'];
  opcionSeleccionada: string = 'default';
}
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TareasService } from './services/tareas.service';
import { NgForOf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, NgForOf],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  listaTareas: string[] = [];
  nuevaTarea: string = '';
  listaCompra: string[] = [];
  nuevaCompra: string = '';

  private _tareasService = inject(TareasService);
  ngOnInit(): void {
    this.listaTareas = this._tareasService.getTareas();
    this.listaCompra = this._tareasService.getCompras();
  }
  agregarTarea() {
    if(this.nuevaTarea.trim()) {
      this._tareasService.agregarTarea(this.nuevaTarea);
      this.nuevaTarea = '';
      this.listaTareas = this._tareasService.getTareas();
    }
  }
  eliminarTarea(index: number) {
    this._tareasService.eliminarTarea(index);
    this.listaTareas = this._tareasService.getTareas();
  }
  agregarCompra() {
    if(this.nuevaCompra.trim()) {
      this._tareasService.agregarCompra(this.nuevaCompra);
      this.nuevaCompra = '';
      this.listaCompra = this._tareasService.getCompras();
    }
  }
  eliminarCompra(index: number) {
    this._tareasService.eliminarCompra(index);
    this.listaCompra = this._tareasService.getCompras();
  }
  
  
}

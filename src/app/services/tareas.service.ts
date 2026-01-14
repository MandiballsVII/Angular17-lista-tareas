import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TareasService {
  private localStorageKey = 'listaTareas';
  private localStorageKey2 = 'listaCompra';

  getTareas() {
    return JSON.parse(localStorage.getItem(this.localStorageKey) as string || '[]');
  }
  
  agregarTarea(tarea: string) {
    const tareas = this.getTareas();
    tareas.push(tarea);
    localStorage.setItem(this.localStorageKey, JSON.stringify(tareas));
  }

  eliminarTarea(index: number) {
    const tareas = this.getTareas();
    tareas.splice(index, 1);
    localStorage.setItem(this.localStorageKey, JSON.stringify(tareas));
  }

  getCompras() {
    return JSON.parse(localStorage.getItem(this.localStorageKey2) as string || '[]');
  }

  agregarCompra(compra: string){
    const compras = this.getCompras();
    compras.push(compra);
    localStorage.setItem(this.localStorageKey2, JSON.stringify(compras));
  }

  eliminarCompra(index: number) {
    const compras = this.getCompras();
    compras.splice(index, 1);
    localStorage.setItem(this.localStorageKey2, JSON.stringify(compras));
  }
}

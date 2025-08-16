import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../services/usuario';

@Component({
  selector: 'app-guardar',
  imports: [FormsModule],
  templateUrl: './guardar.html',
  styleUrl: './guardar.css'
})
export class Guardar {
  servicio = inject(Usuario)

  id: string = "";
  nombre: string = "";
  edad: number = 0;

  guardar(usuario : any){
    console.log(usuario.value);
    this.servicio.postUser(usuario.value).subscribe();
    this.id = ""
    this.nombre = ""
    this.edad = 0;

  }

}

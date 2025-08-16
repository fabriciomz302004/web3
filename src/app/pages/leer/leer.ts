import { Component, inject } from '@angular/core';
import { Usuario } from '../../services/usuario';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-leer',
  imports: [RouterLink],
  templateUrl: './leer.html',
  styleUrl: './leer.css'
})
export class Leer {
  servicio = inject(Usuario)

  usuarios: any=[] 

  ngOnInit(){
    this.cargarUsuarios();
  }

  cargarUsuarios(){
    this.servicio.getUser().subscribe(p => {
      this.usuarios = p;
    });
  }

  eliminarUsuario(id: string){
    this.servicio.deleteUser(id).subscribe()
     // this.cargarUsuarios();
      window.location.reload();
   
  }

}

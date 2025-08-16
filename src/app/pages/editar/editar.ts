import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../services/usuario';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-editar',
  imports: [FormsModule],
  templateUrl: './editar.html',
  styleUrl: './editar.css'
})
export class Editar {
  
  servicio = inject(Usuario)
  ruta = inject(ActivatedRoute)

  id: string = "";
  nombre: string = "";
  edad: number = 0;

  identificacion: any
  usuario:any

  ngOnInit(){
    this.ruta.paramMap.subscribe(p => {
      //tome el parametro de la url
      this.identificacion = p.get('id');
      //trae el usuario mediante el id
      this.servicio.getUsuario(this.identificacion).subscribe(u => {
        //carga los datos del usuario en el formulario
        this.usuario = u;
        this.id = this.usuario.id;
        this.nombre = this.usuario.nombre;
        this.edad = this.usuario.edad;
      });
    });
  }

  editar(usuario: any) {
    console.log(usuario.value);
    this.servicio.updateUsuario(usuario.value).subscribe()
  }

}

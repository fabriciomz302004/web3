import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Usuario {
  constructor(private http: HttpClient) {}

private  API_USER = "http://localhost:3000/usuario";

//guardar - post
  postUser(usuario: JSON) :Observable<any>{
    return this.http.post(this.API_USER, usuario);
  }

//leer una lista - get 
getUser(): Observable<any>{
  return this.http.get(this.API_USER);


}
//eliminar - delete
deleteUser(id: any):Observable<any>{
  return this.http.delete(this.API_USER+"/"+id)
}

//editar
updateUsuario(usuario: any): Observable<any> {
  return this.http.put(this.API_USER + "/" + usuario.id, usuario);
}

//traer un usuario
getUsuario(id: any): Observable<any> {
  return this.http.get(this.API_USER + "/" + id);
}
}
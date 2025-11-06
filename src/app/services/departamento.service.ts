import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../environments/environment';
import { Departamento } from '../interface/departamento.dto';

@Injectable({providedIn: 'root'})
export class DepartamentoService {
    private http=inject(HttpClient)
    private apiUrl = `${environment.apiUrl}/api/Departamentos`;

   getDepartamento(): Observable<Departamento[]>{
    return this.http.get<Departamento[]>(this.apiUrl).pipe(
        tap(response => console.log(response)) 
    )

    
}
findDepartamento(idDepartamento:number):Observable<Departamento>{
    return this.http.get<Departamento>(this.apiUrl+"/"+idDepartamento).pipe(
        tap( response => console.log(response))
    )
}
deleteDepartamento(idDepartamento:number){
    return this.http.delete(this.apiUrl+"/"+idDepartamento).pipe(
        tap( response => console.log(response))
    )
}
createDepartamento(departamento:Departamento):Observable<Departamento>{
    return this.http.post<Departamento>(this.apiUrl,departamento).pipe(
        tap( response => console.log(response))
    )
}
UpdateDepartamento(departamento:Departamento):Observable<Departamento>{
    return this.http.put<Departamento>(this.apiUrl,departamento).pipe(
        tap( response => console.log(response))
    )
}


    }


   
    

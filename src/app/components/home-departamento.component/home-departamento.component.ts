import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { DepartamentoService } from '../../services/departamento.service';
import { Departamento } from '../../interface/departamento.dto';
import { RouterLink } from "@angular/router";
import { tap } from 'rxjs';

@Component({
  selector: 'app-home-departamento.component',
  imports: [RouterLink],
  templateUrl: './home-departamento.component.html',
})
export class HomeDepartamentoComponent implements OnInit {
  ngOnInit(): void {
    this.getDepartamentos();
  }

  private departamentoservice= inject(DepartamentoService)
   departamentos=signal<Departamento[]| null>(null)



  getDepartamentos(){

    this.departamentoservice.getDepartamento().subscribe({
      next:(response : Departamento[]) =>{
        this.departamentos.set(response)
      }
    })

    

  }

  eliminarDepartamento(idDepartamento:number){

    this.departamentoservice.deleteDepartamento(idDepartamento)
    .pipe(
      tap(() =>{
        this.getDepartamentos()
      })
    )
    .subscribe();

  }

}

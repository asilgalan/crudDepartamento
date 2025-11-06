import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { DepartamentoService } from '../../services/departamento.service';
import { single } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { Departamento } from '../../interface/departamento.dto';

@Component({
  selector: 'app-detalle-departamento',
  imports: [],
  templateUrl: './detalle-departamento.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetalleDepartamentoComponent implements OnInit{

    private departamentoService=inject(DepartamentoService)
    departamento=signal<Departamento>(null);
    private route=inject(ActivatedRoute)
    busqueda: number;
   


  ngOnInit(): void {

    this.route.paramMap.subscribe(params =>{
      this.busqueda= parseInt(params.get('idDepartamento'))
    })
   
      this.findDepartamento();

    
   
  } 


  findDepartamento(){

    this.departamentoService.findDepartamento(this.busqueda).subscribe(response=>{
      this.departamento.set(response)

    });
  }

    
}

import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit, runInInjectionContext, signal } from '@angular/core';
import { DepartamentoService } from '../../services/departamento.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Departamento } from '../../interface/departamento.dto';
import { ActivatedRoute, Router } from '@angular/router';
import { delay, tap } from 'rxjs';
@Component({
  selector: 'app-create-departamento',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './create-departamento.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateDepartamentoComponent implements OnInit {

  private departamentoService=inject(DepartamentoService)
  fb=inject(FormBuilder)
  private router=inject(Router)
  private activerouter=inject(ActivatedRoute)
  parametro:number;
  departamento=signal<Departamento>({
    numero:0,
    nombre:'',
    localidad:''
  })
  submit=signal(false)
  Editado=signal(false)


  createForm:FormGroup=this.fb.group({
    numero:['',[Validators.required]],
    nombre:['',[Validators.required]],
    localidad:['',[Validators.required]]
  })

   ngOnInit(): void {
    this.activerouter.paramMap.subscribe(params =>{
       this.parametro=parseInt(params.get('idDepartamento'))
      if(this.parametro){
        this.findDepartamento()
        this.Editado.set(true)
      }
       
    })
   
  } 
  onSubmit(){
    this.submit.set(true);
    if(this.createForm.invalid){
      this.createForm.markAllAsTouched();
      return;
    }

    const { numero, nombre, localidad } = this.createForm.value;
    const nuevoDepartamento: Departamento = {
      numero: Number(numero),
      nombre: nombre,
      localidad: localidad
    };
    console.log(numero,nombre,localidad);

    const operacion$=this.Editado()? this.departamentoService.UpdateDepartamento(nuevoDepartamento):
 this.departamentoService.createDepartamento(nuevoDepartamento)


 operacion$.pipe(
      tap(() =>{
        this.createForm.reset();
        this.submit.set(true)
      }),
      delay(300),
      tap(() => this.router.navigateByUrl("/"))

    ).subscribe()

    
 
      
  }

 findDepartamento() {
    if (!this.parametro) return;
    
    this.departamentoService.findDepartamento(this.parametro).subscribe(response => {
      this.createForm.patchValue({
        numero: response.numero,
        nombre: response.nombre,
        localidad: response.localidad
      });
    });
  }
}

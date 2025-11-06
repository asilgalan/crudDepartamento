import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path:'',
        loadComponent:() => import('./components/home-departamento.component/home-departamento.component').then(h => h.HomeDepartamentoComponent)

    },
    {
        path:'detalles/:idDepartamento',
        loadComponent:() => import('./components/detalle-departamento/detalle-departamento.component').then(d => d.DetalleDepartamentoComponent)

    },
    {
        path:"create",
        loadComponent:() => import('./components/create-departamento/create-departamento.component').then(c => c.CreateDepartamentoComponent)

    },
    {
        path:"create/:idDepartamento",
          loadComponent:() => import('./components/create-departamento/create-departamento.component').then(c => c.CreateDepartamentoComponent)

    }


];

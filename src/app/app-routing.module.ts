import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';

import { EmployeeListComponent } from './employee-list/employee-list.component';
import { EmployeeRegistrationComponent } from './employee-registration/employee-registration.component';
import { EmployeeRegistrationformComponent } from './employeeregistrationform/employeeregistrationform.component';




const routes: Routes = [
 { path:'',
  redirectTo:'login',
  pathMatch:'full'
},
 { path:'login',
  component:LoginComponent
}, {
  path:'registration',component:EmployeeRegistrationComponent
},
// { path:'addemployee',component:EmployeeRegistrationformComponent},




{ path:'dashboard',component:DashboardComponent, 
  children:[ 
    { path:'employeeslist',component:EmployeeListComponent},
   
    { path:'addemployee',component:EmployeeRegistrationformComponent}]},
    
   

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

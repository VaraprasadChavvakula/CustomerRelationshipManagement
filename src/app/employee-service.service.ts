import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from '../Employee';


@Injectable({
  providedIn: 'root'
})
export class EmployeeServiceService {

  private apiUrl='http://localhost:8080/employees/getAllEmployees';




  constructor(private http:HttpClient) {}


   getAllEmployees():Observable<Employee[]>{
    
    return this.http.get<Employee[]>(this.apiUrl);

   }
  }

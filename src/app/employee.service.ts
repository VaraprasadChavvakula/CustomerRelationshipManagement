import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Employee } from '../Employee';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  
   private apiUrl='http://localhost:8080/employees/create';

  //private baseUrl = 'http://localhost:8080/employees';
  constructor(private http:HttpClient) { }

  addEmployee(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, employee);
  }
  // createEmployee(employee: Employee): Observable<Employee> {
  //   return this.http.post<Employee>(`${this.baseUrl}/create`, employee);
  // }

}

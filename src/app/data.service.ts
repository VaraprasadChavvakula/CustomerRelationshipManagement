import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Department } from '../Department';


@Injectable({
  providedIn: 'root'
})
export class DataService {

   private apiUrl='http://localhost:8080/departments/getAllDepartments';
  
   constructor(private http:HttpClient) {}

  getAllDepartments():Observable<Department[]>{
    
    return this.http.get<Department[]>(this.apiUrl);

  }

   
}

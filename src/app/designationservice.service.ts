import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Designation } from './Designation';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DesignationserviceService {

  private apiUrl='http://localhost:8080/designations/getAllDesignations';

  constructor(private http:HttpClient) {}


   getAllDesignations():Observable<Designation[]>{
    
   return this.http.get<Designation[]>(this.apiUrl);
  
  }
   
}

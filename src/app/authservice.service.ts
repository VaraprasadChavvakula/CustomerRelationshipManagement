import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from './login/User';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthserviceService {
  private apiUrl='http://localhost:8080';

  constructor(private http:HttpClient) { }
  login(user:User):Observable<any>{
    return this.http.post(`${this.apiUrl}/login`,user,{responseType:'text'})
  }
}

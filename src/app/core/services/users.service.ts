import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private baseUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) { }

  getUsers(): Observable<any>{
    return this.http.get(this.baseUrl);
  }

  addUser(user: any): Observable<any>{
    return this.http.post(this.baseUrl, user);
  }

  updateUser(id: number, user: any): Observable<any>{
    return this.http.put(`${this.baseUrl}/${id}`, user);
  }

  deleteUser(id: number): Observable<any>{
    return this.http.delete(`${this.baseUrl}/${id}`);
  }




}

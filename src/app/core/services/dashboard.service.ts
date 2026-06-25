import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private baseUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) { }

  getStats(): Observable<any>{
    return this.http.get(`${this.baseUrl}/stats`);
  }

  getSales(): Observable<any>{
    return this.http.get(`${this.baseUrl}/sales`);
  }

  getOrders(): Observable<any>{
    return this.http.get(`${this.baseUrl}/ordersData`);
  }

  getCategories(): Observable<any>{
    return this.http.get(`${this.baseUrl}/categories`);
  }
  
}

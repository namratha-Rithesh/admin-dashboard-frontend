import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private baseUrl = 'http://localhost:3000';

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

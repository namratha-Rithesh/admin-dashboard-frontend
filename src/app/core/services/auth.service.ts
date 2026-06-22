import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }

  login(email: string, password: string): boolean{
    if(
      email === 'admin@test.com' &&
      password === 'admin123'
    ){
      localStorage.setItem('token', 'fake-jwt-token');
      localStorage.setItem('role','admin');

      return true;
    } 

    if(
      email === 'user@test.com' &&
      password === 'user123'
    ){
      localStorage.setItem('token','fake-jwt-token');
      localStorage.setItem('role','user');

      return true;
    }

    return false;
  }

  getRole(): string{
    return localStorage.getItem('role') || '';
  }

  logout(){
     localStorage.removeItem('token');
      localStorage.removeItem('role');

  }

  isLoggedIn(): boolean{
    return !!localStorage.getItem('token');
  }
}

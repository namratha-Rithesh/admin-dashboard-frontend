import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  email= '';
  password= '';

  constructor(private authService: AuthService, private router: Router,private snackBar: MatSnackBar) { }

  ngOnInit(): void {
  }

  login(){

    const success = this.authService.login(
      this.email,
      this.password
    );

    if(success){
        console.log('Before Navigation');

      this.router.navigate(['/dashboard']);

        console.log('After Navigation');

      this.snackBar.open(
        'Login Successful',
        'Close',
        {
          duration: 2000
        }
      );
    } else {
      this.snackBar.open(
        'Invalid Credentials',
        'Close',
        {
          duration: 3000
        }
      );
    }
  }
}

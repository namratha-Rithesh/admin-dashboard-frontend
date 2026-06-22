import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  breadcrumb = 'Dashboard';

  constructor(private authService:AuthService, private router:Router) { }

  ngOnInit(): void {
    console.log(this.router.events);
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    )
    .subscribe(() => {
      const url = this.router.url;

      if(url === '/dashboard'){
        this.breadcrumb = 'Dashboard';
      }
      else if(url === '/users'){
        this.breadcrumb = 'Users';
      }
      else if(url === '/users/add'){
        this.breadcrumb = 'Users > Add User';
      }
      else if(url.includes('/users/edit')){
        this.breadcrumb = 'Users > Edit User';
      }
      else{
        this.breadcrumb = 'Admin Dashboard';
      }
    })
  }

  logout(){
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

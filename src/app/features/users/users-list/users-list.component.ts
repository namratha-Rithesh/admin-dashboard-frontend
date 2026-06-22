import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { UsersService } from 'src/app/core/services/users.service';

import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss']
})
export class UsersListComponent implements OnInit, AfterViewInit  {

  displayedColumns: string[] = ['name', 'email', 'role', 'actions'];

  dataSource = new MatTableDataSource<any>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private userService: UsersService, private snackbar:MatSnackBar) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator=this.paginator;
    this.dataSource.sort=this.sort;
  }

  loadUsers() {
    this.userService.getUsers().subscribe(data =>{
      this.dataSource.data =data;
      console.log(data);
    });
  }

  applyFilter(value: String){

    this.dataSource.filter = value.trim().toLowerCase();
  }

  deleteUser(id:number){
    this.userService.deleteUser(id).subscribe(()=>{
      this.loadUsers();  //Refresh

      this.snackbar.open(
        'User Deleted Successfully',
        'Close',
        {
          duration: 3000
        }
      );
    })
  }
  
}

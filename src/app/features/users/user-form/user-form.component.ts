import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { UsersService } from 'src/app/core/services/users.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {

  userForm!: FormGroup;
  // ! - definite assignment assertion - tells compiler that the value will be definitely be used before it is used.
  userId!: number;
  isEditMode = false;

  constructor(private fb:FormBuilder, private usersService:UsersService, private route: ActivatedRoute, private router:Router,
    private snackbar: MatSnackBar
  ) { }

  ngOnInit(): void {

    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required]
    });

    // Check edit mode
    this.userId = Number(this.route.snapshot.params['id']);
    // Converting to number cz route params always returns string, when finding , due to strict comparison, number gets evaluated 
    // to string, hence converting before using find method.

    if(this.userId){
      this.isEditMode = true;

      this.usersService.getUsers().subscribe(users =>{
        const user = users.find((u: any) => u.id === this.userId);
        this.userForm.patchValue(user);
      });
    }
  }

  onSubmit(){
    if(this.userForm.invalid) return;

    if(this.isEditMode){
      this.usersService.updateUser(this.userId, this.userForm.value)
        .subscribe(() =>{

              this.snackbar.open(
            'User Updated Successfully',
            'Close',
            {
              duration: 3000
            }
          );
      this.router.navigate(['/users'])});          

    } else {
      this.usersService.addUser(this.userForm.value)
        .subscribe(() => {
          this.snackbar.open(
            'User Added Successfully',
            'Close',
            {
              duration: 2000
            }
          );

          this.router.navigate(['/users'])});
    }
  }
  
}

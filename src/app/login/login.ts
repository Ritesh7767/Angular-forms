import { Component, OnInit, Pipe } from '@angular/core';
import { AuthService } from '../auth-service';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {

  // username: string | null = null;
  // password: string | null  = null;

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ){}

  ngOnInit(): void {
    this.form = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    })

    // this.form.valueChanges.subscribe(value => {
    //   console.log("form value", value)
    // })
    // this.form.valueChanges.subscribe({
    //   next: (value) => console.log("form value", value),
    //   error: (error) => console.log("form error", error)
    // })

    this.form.get("username")?.valueChanges.subscribe(value => console.log(value))
    this.form.get("email")?.valueChanges.subscribe(value => console.log("email value", value))
    this.form.get("password")?.valueChanges.subscribe(value => console.log(value))
  }

  handleSubmit(){
    this.form.markAllAsTouched()
    // alert("User detail submitted")
    // console.log("username", this.username)
    // console.log("password", this.password)  

    // if (!this.username?.trim() || !this.password?.trim()) return alert("Please provide proper username and password");
    // this.authService
    //   .login(this.username, this.password)
    //   .then(() => this.router.navigate(['/task']))
    //   .catch(err => alert(err))
  }
}

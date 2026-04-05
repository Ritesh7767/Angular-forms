import { Injectable } from '@angular/core';

interface userDetails {
  username: string;
  email: string;
  profession: string;
  hobbie: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private userDetails: userDetails = {
    username: "ritesh7767",
    email: "ritesh776782@gmail.com",
    profession: "Software Engineer",
    hobbie: "Coding"
  }
  isLoggedIn = false;
  login(username: string, password: string){
    return new Promise((resolve, reject) => {
      if (password !== "Ritesh@7767" || username !== "ritesh7767"){
        return reject("Invalid Credential Provided")
      }
      this.isLoggedIn = true;
      resolve({
        message: "Logged in successfully",
        userDetails: this.userDetails
      })
    })
  }
  
  logout(){
    this.isLoggedIn = false;
  }
  
  getUserDetails(){
    if (!this.isLoggedIn) throw new Error("Login first idiot")
    return this.userDetails;
  }
}

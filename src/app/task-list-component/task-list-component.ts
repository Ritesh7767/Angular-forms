import { Component, effect, OnInit } from '@angular/core';
import { TaskService } from '../task-service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service';
import { RouteReuseStrategy } from '@angular/router';

@Component({
  selector: 'app-task-list-component',
  imports: [CommonModule],
  templateUrl: './task-list-component.html',
  styleUrl: './task-list-component.css',
})
export class TaskListComponent implements OnInit {

  constructor(
    public taskService: TaskService,
    private authService: AuthService,
    private readonly router: Router

  ){
    effect(() => {
      console.log("this is from effect function")
    })
  }

  ngOnInit(): void {
    console.log(this.authService.isLoggedIn)
    if (!this.authService.isLoggedIn) this.router.navigate(["login"])
  }
}

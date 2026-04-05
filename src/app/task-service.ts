import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private task: string[] = []

  addTask(task: string){
    if (!task.trim().length) return
    this.task.push(task)
  }

  deleteTask(task: string){
    this.task.filter(element => element != task)
  }

  getTask(){
    return this.task;
  }
}

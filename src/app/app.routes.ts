import { Routes } from '@angular/router';
import { Login } from './login/login';
import { TaskListComponent } from './task-list-component/task-list-component';

export const routes: Routes = [
    {
        path: "",
        pathMatch: "full",
        redirectTo: "login"
    },
    {
        path: "login",
        component: Login
    },
    {
        path: "task",
        component: TaskListComponent
    }
];

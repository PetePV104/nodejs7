import { Component } from '@angular/core';
import { AddTodoComponent } from './add-todo';
import { ListTodoComponent } from './list-todo/list-todo';

export const appConfig = {
  providers: [],
};

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: true,
  imports: [AddTodoComponent, ListTodoComponent],
})
export class App {}

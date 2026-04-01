import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { TodoService } from './todo';

@Component({
  selector: 'app-add-todo',
  templateUrl: './add-todo.html',
  standalone: true,
  imports: [FormsModule, NgClass],
})
export class AddTodoComponent {
  newTodo = '';

  constructor(public todoService: TodoService) {}

  add() {
    if (this.newTodo.trim() !== '') {
      this.todoService.addTodo(this.newTodo);
      this.newTodo = '';
    }
  }

  changeTheme() {
    this.todoService.changeTheme();
  }
}

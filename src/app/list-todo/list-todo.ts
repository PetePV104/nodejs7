import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoService } from '../todo';

@Component({
  selector: 'app-list-todo',
  templateUrl: './list-todo.html',
  standalone: true,
  imports: [CommonModule],
})
export class ListTodoComponent {
  constructor(public todoService: TodoService) {}

  edit(i: number, text: string) {
    let newText = prompt('Edit:', text);
    if (newText !== null) {
      this.todoService.editTodo(i, newText);
    }
  }
}

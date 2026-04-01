import { Injectable } from '@angular/core';
import { signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  todos = signal<string[]>([]);

  themes: string[] = ['light', 'dark', 'blue'];
  currentThemeIndex = signal(0);

  // ეს ხდის theme-ს reactive
  theme = computed(() => this.themes[this.currentThemeIndex()]);

  addTodo(todo: string) {
    this.todos.update((items) => [...items, todo]);
  }

  deleteTodo(index: number) {
    this.todos.update((items) => items.filter((_, i) => i !== index));
  }

  editTodo(index: number, text: string) {
    this.todos.update((items) => {
      items[index] = text;
      return [...items];
    });
  }

  getTodos() {
    return this.todos();
  }

  changeTheme() {
    this.currentThemeIndex.update((current) => (current + 1) % this.themes.length);
  }

  getTheme() {
    return this.theme();
  }
}

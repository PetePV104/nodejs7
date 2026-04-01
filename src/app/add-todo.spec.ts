import { TestBed } from '@angular/core/testing';

import { AddTodo } from './add-todo';

describe('AddTodo', () => {
  let service: AddTodo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AddTodo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

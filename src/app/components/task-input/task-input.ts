import { Component } from '@angular/core';
import { taskStore } from '../../shared/task-store/task-store';

@Component({
  selector: 'app-task-input',
  imports: [],
  templateUrl: './task-input.html',
  styleUrl: './task-input.css',
})
export class TaskInput {

  add(value : string){
    taskStore.addTask(value);
  }

  search(value : string){
    taskStore.search.set(value);
  }

}

import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { taskStore } from '../../shared/task-store/task-store';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {

  private router = inject(Router);

  tasks = taskStore.filteredTasks;

  remove(id : number){
    taskStore.removeTask(id);
  }

  view(id : number){
    this.router.navigate(['/details', id]);
  }


}

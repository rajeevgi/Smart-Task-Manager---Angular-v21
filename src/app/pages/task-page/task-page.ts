import { Component } from '@angular/core';
import { TaskInput } from "../../components/task-input/task-input";
import { TaskList } from "../../components/task-list/task-list";
import { HeavyStats } from "../../components/heavy-stats/heavy-stats";
import { FormsEx } from "../forms-ex/forms-ex";

@Component({
  selector: 'app-task-page',
  imports: [TaskInput, TaskList, HeavyStats, FormsEx],
  templateUrl: './task-page.html',
  styleUrl: './task-page.css',
})
export class TaskPage {}

import { Component, computed } from '@angular/core';
import { taskStore } from '../../shared/task-store/task-store';

@Component({
  selector: 'app-heavy-stats',
  imports: [],
  templateUrl: './heavy-stats.html',
  styleUrl: './heavy-stats.css',
})
export class HeavyStats {
  total = computed(() => taskStore.tasks().length); 
}

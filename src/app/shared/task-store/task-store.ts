import { Component, computed, signal, Signal } from '@angular/core';

class TaskStore {
  tasks = signal<any[]>([]);
  search = signal('');

  filteredTasks = computed(() =>
    this.tasks().filter((t) => t.title.toLowerCase().includes(this.search().toLowerCase())),
  );

  addTask(title: string) {
    if (!title.trim()) return;
    this.tasks.update((t) => [...t, { id: Date.now(), title }]);
  }

  removeTask(id: number) {
    this.tasks.update((t) => t.filter((x) => x.id !== id));
  }
}

export const taskStore = new TaskStore();

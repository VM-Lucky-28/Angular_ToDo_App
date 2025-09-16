import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';

// import { RouterLink } from "../../node_modules/@angular/router/router_module.d";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, FormsModule, NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // protected readonly title = signal('Todo');

  // task = '';

  // taskList: { id: number; task: string; completed: boolean }[] = [];

  // addTask() {
  //   if (this.task.trim() === '') return;
  //   this.taskList.push({ id: this.taskList.length + 1, task: this.task, completed: false });
  //   this.task = '';
  // }

  // markCompleted(id: number) {
  //   const task = this.taskList.find((t) => t.id === id);
  //   if (task) task.completed = true;
  // }

  // markPending(id: number) {
  //   const task = this.taskList.find((t) => t.id === id);
  //   if (task) task.completed = false;
  // }

  // deleteTask(id: number) {
  //   this.taskList = this.taskList.filter((t) => t.id !== id);
  // }
}

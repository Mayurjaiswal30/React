import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatCardModule, FormsModule, MatCardModule, MatButtonModule],   // ✅ ADD HERE
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class AppComponent {

  newTask = '';

  tasks = [
    { title: 'Learn Angular', status: 'todo' },
    { title: 'Build UI', status: 'progress' },
    { title: 'Deploy Project', status: 'done' }
  ];

  addTask() {
    if (this.newTask.trim()) {
      this.tasks.push({
        title: this.newTask,
        status: 'todo'
      });

      this.newTask = '';
    }
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }

  moveTask(task: any, status: string) {
    task.status = status;
  }
}
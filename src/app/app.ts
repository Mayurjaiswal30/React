import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

import {
  BehaviorSubject
} from 'rxjs';

interface TeamMember {
  id: number;
  name: string;
  avatar: string;
}

interface Task {
  id?: number;
  title: string;
  status: 'todo' | 'progress' | 'done';
  assignedTo?: TeamMember;
}

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    RouterOutlet,
    HttpClientModule
  ],

  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class AppComponent implements OnInit {

  // API URL
  apiUrl = 'http://localhost:3000/tasks';

  // INPUT
  newTask: string = '';

  // RXJS STATE
  private tasksSubject = new BehaviorSubject<Task[]>([]);

  // TASK ARRAY
  tasks: Task[] = [];

  // MOCK TEAM MEMBERS
  teamMembers: TeamMember[] = [

    {
      id: 1,
      name: 'Mayur',
      avatar: '👨‍💻'
    },

    {
      id: 2,
      name: 'Rahul',
      avatar: '🧑‍🚀'
    },

    {
      id: 3,
      name: 'Priya',
      avatar: '👩‍💻'
    },

    {
      id: 4,
      name: 'Aman',
      avatar: '🧑‍🔧'
    }

  ];

  constructor(private http: HttpClient) {}

  // LOAD TASKS
  ngOnInit(): void {

    // SUBSCRIBE TO RXJS STATE
    this.tasksSubject.subscribe(tasks => {

      this.tasks = tasks;

    });

    this.getTasks();
  }

  // GET TASKS
  getTasks() {

    this.http.get<Task[]>(this.apiUrl)
      .subscribe((data) => {

        // UPDATE RXJS STATE
        this.tasksSubject.next(data);

      });
  }

  // ADD TASK
  addTask() {

    if (this.newTask.trim() !== '') {

      const newTaskObj: Task = {

        title: this.newTask,
        status: 'todo'

      };

      this.http.post<Task>(
        this.apiUrl,
        newTaskObj
      ).subscribe((createdTask) => {

        // LOCAL STATE UPDATE
        const updatedTasks = [

          ...this.tasksSubject.value,
          createdTask

        ];

        this.tasksSubject.next(updatedTasks);

        this.newTask = '';

      });
    }
  }

  // MOVE TASK
  moveTask(
    task: Task,
    newStatus: 'todo' | 'progress' | 'done'
  ) {

    const updatedTask = {

      ...task,
      status: newStatus

    };

    this.http.put<Task>(
      `${this.apiUrl}/${task.id}`,
      updatedTask

    ).subscribe((response) => {

      const updatedTasks = this.tasksSubject.value.map(t =>

        t.id === task.id
          ? response
          : t

      );

      this.tasksSubject.next(updatedTasks);

    });
  }

  // DELETE TASK
  deleteTask(id: number | undefined) {

    this.http.delete(
      `${this.apiUrl}/${id}`

    ).subscribe(() => {

      const updatedTasks = this.tasksSubject.value.filter(
        task => task.id !== id
      );

      this.tasksSubject.next(updatedTasks);

    });
  }

  // ASSIGN TEAM MEMBER
  assignMember(
    task: Task,
    memberId: string
  ) {

    const selectedMember = this.teamMembers.find(
      member => member.id === Number(memberId)
    );

    if (selectedMember) {

      const updatedTask = {

        ...task,
        assignedTo: selectedMember

      };

      this.http.put<Task>(
        `${this.apiUrl}/${task.id}`,
        updatedTask

      ).subscribe((response) => {

        const updatedTasks = this.tasksSubject.value.map(t =>

          t.id === task.id
            ? response
            : t

        );

        this.tasksSubject.next(updatedTasks);

      });
    }
  }
}
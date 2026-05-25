import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface TeamMember {
  id: number;
  name: string;
  avatar: string;
}

export interface Task {
  id: number;
  title: string;
  status: 'todo' | 'progress' | 'done';
  assignedTo?: TeamMember;
}

@Injectable({
  providedIn: 'root'
})

export class TaskService {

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
    }

  ];

  // RXJS STATE
  private tasksSubject = new BehaviorSubject<Task[]>([
    {
      id: 1,
      title: 'Learn Angular',
      status: 'todo',
      assignedTo: this.teamMembers[0]
    },

    {
      id: 2,
      title: 'Create UI',
      status: 'progress',
      assignedTo: this.teamMembers[1]
    }
  ]);

  // OBSERVABLE
  tasks$ = this.tasksSubject.asObservable();

  // GET CURRENT TASKS
  getTasks() {
    return this.tasksSubject.value;
  }

  // ADD TASK
  addTask(title: string) {

    const updatedTasks = [
      ...this.tasksSubject.value,
      {
        id: Date.now(),
        title,
        status: 'todo' as 'todo',
      }
    ];
    this.tasksSubject.next(updatedTasks);
  }

  // MOVE TASK
  moveTask(
    taskId: number,
    status: 'todo' | 'progress' | 'done'
  ) {

    const updatedTasks = this.tasksSubject.value.map(task => {

      if (task.id === taskId) {
        return {
          ...task,
          status
        };
      }

      return task;
    });

    this.tasksSubject.next(updatedTasks);
  }

  // DELETE TASK
  deleteTask(taskId: number) {

    const updatedTasks = this.tasksSubject.value.filter(
      task => task.id !== taskId
    );

    this.tasksSubject.next(updatedTasks);
  }

  // ASSIGN MEMBER
  assignMember(taskId: number, memberId: number) {

    const member = this.teamMembers.find(
      m => m.id === memberId
    );

    const updatedTasks = this.tasksSubject.value.map(task => {

      if (task.id === taskId) {

        return {
          ...task,
          assignedTo: member
        };
      }

      return task;
    });

    this.tasksSubject.next(updatedTasks);
  }

}
import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task';

@Component({
  selector: 'app-task-board',
  templateUrl: './task-board.component.html'
})
export class TaskBoardComponent implements OnInit {
  todo: Task[] = [];
  inProgress: Task[] = [];
  done: Task[] = [];

  form = this.fb.group({
    title: ['', Validators.required],
    description: [''],
    priority: ['medium'],
    dueDate: ['']
  });

  editing: Task | null = null;

  constructor(private fb: FormBuilder, private tasks: TaskService) {}

  ngOnInit() {
    this.refresh();
  }

  refresh() {
    this.tasks.list().subscribe(list => {
      this.todo = list.filter(t => t.status === 'todo');
      this.inProgress = list.filter(t => t.status === 'in-progress');
      this.done = list.filter(t => t.status === 'done');
    });
  }

  create() {
    if (this.form.invalid) return;
    this.tasks.create({ ...this.form.value, status: 'todo' } as any).subscribe(() => {
      this.form.reset({ priority: 'medium' });
      this.refresh();
    });
  }

  setStatus(task: Task, status: Task['status']) {
    if (!task._id) return;
    this.tasks.update(task._id, { status }).subscribe(() => this.refresh());
  }

  startEdit(task: Task) {
    this.editing = task;
    this.form.patchValue({
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate ? task.dueDate.substring(0,10) : ''
    });
  }

  saveEdit() {
    if (!this.editing?._id) return;
    this.tasks.update(this.editing._id, this.form.value as any).subscribe(() => {
      this.editing = null;
      this.form.reset({ priority: 'medium' });
      this.refresh();
    });
  }

  cancelEdit() {
    this.editing = null;
    this.form.reset({ priority: 'medium' });
  }

  remove(task: Task) {
    if (!task._id) return;
    if (!confirm('Delete this task?')) return;
    this.tasks.remove(task._id).subscribe(() => this.refresh());
  }
}

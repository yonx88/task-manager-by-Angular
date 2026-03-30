import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../services/task-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);
private router = inject(Router);
  taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
  });


  onSubmit() {
    if (this.taskForm.valid) {
      console.log(this.taskForm.value);
      const { title, description } = this.taskForm.value;
      if (title && description) {
      this.taskService.addTask(title, description);
      this.taskForm.reset();
      this.router.navigate(['/']);
    }
}
}}
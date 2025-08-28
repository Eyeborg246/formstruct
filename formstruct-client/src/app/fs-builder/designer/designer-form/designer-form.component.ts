import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FSModelService } from '../../../../services/fs-model.service';
import { Router } from '@angular/router';
import { FSForm } from '../../../../models/fs-model.model';

@Component({
  selector: 'app-designer-form',
  imports: [ReactiveFormsModule],
  templateUrl: './designer-form.component.html',
  styleUrl: './designer-form.component.scss'
})
export class DesignerFormComponent {

  trySubmit: boolean = false;
  error: string | null = null;

  form: FormGroup = new FormGroup({
    title: new FormControl('', Validators.required)
  });

  get title() {
    return this.form.get('title');
  }

  constructor(private modelService: FSModelService, private router: Router) {
  }

  onSubmit() {
    this.trySubmit = true;
    if (!this.form.valid) {
      return;
    }
    this.modelService.createNewForm(new FSForm({
      title: this.title!.value
    })).subscribe({
      next: (res) => {
        if (res && res.id) {
          this.router.navigate(['/designer', res.id]);
        }
        else {
          this.error = 'Invalid response from server';
        }
      },
      error: (err) => {
        this.error = 'An error occurred while processing the request';
      }
    });
  }
}

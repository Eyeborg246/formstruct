import { Component, input, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FSFieldType } from '../../../../models/fs-model.model';

@Component({
  selector: 'app-designer-field',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './designer-field.component.html',
  styleUrl: './designer-field.component.scss'
})
export class DesignerFieldComponent implements OnInit, OnDestroy {

  fieldForm = input.required<FormGroup>();
  saveAttempted = input<boolean>();
  type = FSFieldType;

  ngOnInit(): void {
  }


  get fieldName() {
    return this.fieldForm().get('fieldName')
  }

  get fieldType() {
    return this.fieldForm().get('fieldType');
  }

  ngOnDestroy(): void {

  }

  getError(formField: string, displayName: string): string {
    const f = this.fieldForm().get(formField);
    if (!f) {
      return '';
    }
    return f.hasError('required') ? `${displayName} is required` : '';
  }
}

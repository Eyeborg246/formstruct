import { Component, computed, inject, input, InputSignal, OnChanges, OnInit, output, OutputEmitterRef, signal, SimpleChanges, WritableSignal } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { DesignerFieldComponent } from "../designer-field/designer-field.component";
import { FSField, FSFieldType, FSPage } from '../../../../models/fs-model.model';

@Component({
  selector: 'app-designer-page',
  imports: [ReactiveFormsModule, DesignerFieldComponent],
  templateUrl: './designer-page.component.html',
  styleUrl: './designer-page.component.scss'
})
export class DesignerPageComponent implements OnInit {

  onSave: OutputEmitterRef<FSPage> = output<FSPage>();

  fieldGroups: FormGroup[] = [];
  editTitle: boolean = false;

  model = input.required<FSPage>();
  form = computed<FormGroup>(() => {
    const page = this.model();    
    return this.builder.group({
      title: [page.title, Validators.required],
      fields: this.builder.array(page.fields.map(m => this.builder.group({
        fieldId: [m.id],
        fieldName: [m.label, Validators.required],
        fieldType: [m.fieldtype, this.validateFieldType]
      })))
    });
  });
  formFields = computed<FormGroup[]>(() => {
    const arr = this.form().get('fields') as FormArray;
    return arr.controls.map(m => m as FormGroup);
  });
  saveAttempted: boolean = false;

  private builder: FormBuilder = inject(FormBuilder);

  ngOnInit(): void {
  }

  validateFieldType(control: AbstractControl): ValidationErrors {
    if (control.getRawValue() != FSFieldType.none) {
      return {};
    }
    return {
      'required': true
    }
  }

  toggleTitleEdit(): void {
    this.editTitle = true;
  }

  saveTitle(): void {
    const titleField = this.form().get('title');
    if (titleField && titleField.valid) {
      this.model().title = titleField.value;
      this.editTitle = false;
    }
  }

  onAddField(event: any): boolean {
    const arr = this.form().get('fields') as FormArray;
    const newGroup = this.builder.group({
      fieldName: ['', Validators.required],
      fieldType: [FSFieldType.none, this.validateFieldType]
    });
    arr.push(newGroup);  
    this.formFields().push(newGroup);
    return false;
  }

  save(event: any): boolean {
    const form = this.form();
    this.saveAttempted = true;
    if (!form.valid) {
      return false;
    }
    const page = this.model();
    page.patch({
      title: form.get('title')?.getRawValue(),
      fields: this.formFields().map(m => new FSField({
        id: m.get('fieldId')?.getRawValue(),
        label: m.get('fieldName')?.getRawValue(),
        fieldtype: m.get('fieldType')?.getRawValue()
      }))
    });
    this.onSave.emit(page);
    return false;
  }


}

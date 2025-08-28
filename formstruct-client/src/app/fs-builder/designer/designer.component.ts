import { Component, input, Input, OnInit } from '@angular/core';
import { FSModelService } from '../../../services/fs-model.service';
import { FSForm, FSPage } from '../../../models/fs-model.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DesignerPageComponent } from "./designer-page/designer-page.component";

@Component({
  selector: 'app-designer',
  imports: [CommonModule, FormsModule, DesignerPageComponent],
  providers: [FSModelService],
  templateUrl: './designer.component.html',
  styleUrl: './designer.component.scss'
})
export class DesignerComponent implements OnInit {
  id = input.required<string>();
  model: FSForm;
  activePage?: FSPage | null;
  status: string | null = null;
  statusClass: string = 'alert alert-success';

  constructor(private modelService: FSModelService) {
    this.model = new FSForm();
  }

  ngOnInit() {
    this.modelService.getModelById(this.id())
      .subscribe({
        next: (model) => {
          this.model = model;
        },
        error: (err) => {
          console.error('Failed to load model:', err);
        }
      });
  }

  onAddPage(event: any) {
    this.model.pages.push(new FSPage({
      title: this.getNewPageName()
    }));
    return false;
  }

  private getNewPageName() {
    return 'Page ' + (this.model.pages.length + 1);
  }

  setActivePage(page: FSPage) {
    this.activePage = page;
  }

  saveActivePage(page: FSPage) {
    this.activePage = null;
  }

  saveAll() {
    this.status = '';
    this.modelService.updateForm(this.model)
      .subscribe({
        next: (res) => {
          if (res) {
            this.status = 'Saved successfully';
            this.statusClass = 'alert alert-success';
          }
          else {
            this.status = 'Server returned an invalid response';
            this.statusClass = 'alert alert-danger';
          }
        },
        error: (err) => {
          this.status = 'An error occurred while saving the form';
          this.statusClass = 'alert alert-danger';
        }
      });
  }
}

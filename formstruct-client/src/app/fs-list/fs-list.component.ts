import { Component, OnInit } from '@angular/core';
import { FSModelService } from '../../services/fs-model.service';
import { FSForm } from '../../models/fs-model.model';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-fs-list',
  imports: [CommonModule, RouterLink],
  providers: [FSModelService],
  templateUrl: './fs-list.component.html',
  styleUrl: './fs-list.component.scss'
})
export class FsListComponent implements OnInit {

  models?: FSForm[];

  constructor(private modelService: FSModelService) {
  }

  ngOnInit() {
    this.modelService.getSavedModels().subscribe({
      next: (models) => {
        this.models = models;
      }
      , error: (err) => {
        console.error('Failed to load models:', err);
      }
    });
  }

  addForm() {
    
  }

}

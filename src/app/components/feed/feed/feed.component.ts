import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../../../core/application/project.service';
import { Project } from '../../../core/domain/models/project.model';

@Component({
  selector: 'app-feed',
  templateUrl: './feed.component.html'
})
export class FeedComponent implements OnInit {
  projects: Project[] = [];

  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    this.projects = this.projectService.getAllProjects();
  }
}

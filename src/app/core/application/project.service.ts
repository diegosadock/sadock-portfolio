// core/application/project.service.ts
import { Injectable } from '@angular/core';
import { ProjectRepository } from '../domain/repositories/project.repository';
import { Project } from '../domain/models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  constructor(private repo: ProjectRepository) {}

  getAllProjects(): Project[] {
    return this.repo.getAll();
  }
}

// core/domain/repositories/project.repository.ts
import { Project } from '../models/project.model';

export abstract class ProjectRepository {
  abstract projects: Project[];
  abstract getAll(): Project[];
}

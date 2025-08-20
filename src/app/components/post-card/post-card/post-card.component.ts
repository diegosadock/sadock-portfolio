import { Component, Input } from '@angular/core';
import { Project } from '../../../core/domain/models/project.model';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent {
  @Input() project!: Project;

  likes = 0;
  comments = 0;

  likeProject(): void {
    this.likes++;
  }

  commentProject(): void {
    this.comments++;
  }
}

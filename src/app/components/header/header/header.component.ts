import { Component } from '@angular/core';
import { ThemeService } from '../../../shared/services/theme.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  constructor(public theme: ThemeService) { }

  toggleTheme(): void {
    this.theme.toggle();
  }
}

import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar/sidebar.component';
import { RightbarComponent } from './components/rightbar/rightbar/rightbar.component';
import { FeedComponent } from './components/feed/feed/feed.component';
import { PostCardComponent } from './components/post-card/post-card/post-card.component';
import { ProjectRepository } from './core/domain/repositories/project.repository';
import { ProjectRepositoryImpl } from './infrastructure/data/project.repository.impl';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    SidebarComponent,
    RightbarComponent,
    FeedComponent,
    PostCardComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [
    provideClientHydration(),
    { provide: ProjectRepository, useClass: ProjectRepositoryImpl }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

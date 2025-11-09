import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { UsersComponent } from './pages/users/users.component';
import { PostsComponent } from './pages/posts/posts.component';
import { provideHttpClient } from '@angular/common/http';
import { TodosComponent } from './pages/todos/todos.component';
import { EventsComponent } from './pages/events/events.component';


export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'users', component: UsersComponent, providers: [provideHttpClient()] },
  { path: 'posts', component: PostsComponent, providers: [provideHttpClient()] },
  { path: 'todos', component: TodosComponent, providers: [provideHttpClient()] },
  { path: 'events', component: EventsComponent },
];

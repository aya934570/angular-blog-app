import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Posts } from './pages/posts/posts';
import { PostDetails } from './pages/post-details/post-details';
import { AddPost } from './pages/add-post/add-post';
import { About } from './pages/about/about';
import { Notfound } from './pages/notfound/notfound';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'posts', component: Posts },
  { path: 'posts/:id', component: PostDetails },
  { path: 'add-post', component: AddPost },
  { path: 'about', component: About },
  { path: '**', component: Notfound },
];
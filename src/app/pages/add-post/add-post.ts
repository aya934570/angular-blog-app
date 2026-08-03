import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { PostForm } from '../../components/post-form/post-form';
import { BlogService, Post } from '../../services/blog';

@Component({
  selector: 'app-add-post',
  imports: [PostForm],
  templateUrl: './add-post.html',
  styleUrl: './add-post.css',
})
export class AddPost {
  blogService = inject(BlogService);
  router = inject(Router);

  onPostAdded(post: Post) {
    this.blogService.addPostLocally(post);
    this.router.navigate(['/posts']);
  }
}
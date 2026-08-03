import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BlogService, Post, PostComment, User } from '../../services/blog';

@Component({
  selector: 'app-post-details',
  imports: [],
  templateUrl: './post-details.html',
  styleUrl: './post-details.css',
})
export class PostDetails implements OnInit {
  route = inject(ActivatedRoute);
  blogService = inject(BlogService);

  
  selectedPost = signal<Post | null>(null);
  author = signal<User | null>(null);
  comments = signal<PostComment[]>([]);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.blogService.getPostById(id).subscribe({
      next: (post) => {
        this.selectedPost.set(post);
        this.blogService.getUserById(post.userId).subscribe({
          next: (user) => this.author.set(user),
          error: (err) => console.error(err),
        });
      },
      error: (err) => console.error(err),
    });

    this.blogService.getCommentsByPostId(id).subscribe({
      next: (data) => this.comments.set(data),
      error: (err) => console.error(err),
    });
  }
}
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

export interface PostComment {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
}

@Injectable({
  providedIn: 'root',
})
export class BlogService {
  http = inject(HttpClient);

  postsUrl = 'https://jsonplaceholder.typicode.com/posts';
  usersUrl = 'https://jsonplaceholder.typicode.com/users';
  commentsUrl = 'https://jsonplaceholder.typicode.com/comments';

  
  posts = signal<Post[]>([]);

  loadPosts() {
    return this.http.get<Post[]>(this.postsUrl);
  }

  getPostById(id: number) {
    return this.http.get<Post>(`${this.postsUrl}/${id}`);
  }

  loadUsers() {
    return this.http.get<User[]>(this.usersUrl);
  }

  getUserById(id: number) {
    return this.http.get<User>(`${this.usersUrl}/${id}`);
  }

  getCommentsByPostId(postId: number) {
    return this.http.get<PostComment[]>(`${this.commentsUrl}?postId=${postId}`);
  }

  setPosts(posts: Post[]) {
    this.posts.set(posts);
  }

  addPostLocally(post: Post) {
    this.posts.update((posts) => [post, ...posts]);
  }

  deletePostLocally(id: number) {
    this.posts.update((posts) => posts.filter((p) => p.id !== id));
  }
}
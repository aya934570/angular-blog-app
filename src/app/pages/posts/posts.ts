import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { BlogService, User } from '../../services/blog';
import { PostCard } from '../../components/post-card/post-card';

@Component({
  selector: 'app-posts',
  imports: [PostCard],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts implements OnInit {
  blogService = inject(BlogService);

  users = signal<User[]>([]);
  searchTerm = signal('');
  selectedUserId = signal<number | null>(null);
  loading = signal(true);

  
  totalPosts = computed(() => this.blogService.posts().length);

  
  filteredPosts = computed(() => {
    let result = this.blogService.posts();
    const term = this.searchTerm().toLowerCase();

    if (term) {
      result = result.filter((p) => p.title.toLowerCase().includes(term));
    }
    if (this.selectedUserId()) {
      result = result.filter((p) => p.userId === this.selectedUserId());
    }
    return result;
  });

  filteredCount = computed(() => this.filteredPosts().length);

  ngOnInit(): void {
    this.loading.set(true);

    this.blogService.loadPosts().subscribe({
      next: (data) => {
        this.blogService.setPosts(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.loading.set(false);
      },
    });

    this.blogService.loadUsers().subscribe({
      next: (data) => this.users.set(data),
      error: (err) => console.error(err),
    });
  }

  onSearchChange(value: string) {
    this.searchTerm.set(value);
  }

  onUserFilterChange(value: string) {
    this.selectedUserId.set(value ? +value : null);
  }

  onDeletePost(id: number) {
    this.blogService.deletePostLocally(id);
  }
}
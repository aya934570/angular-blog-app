import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Post } from '../../services/blog';

@Component({
  selector: 'app-post-card',
  imports: [RouterLink],
  templateUrl: './post-card.html',
  styleUrl: './post-card.css',
})
export class PostCard implements OnChanges, OnDestroy {
  @Input() post!: Post;
  @Output() delete = new EventEmitter<number>();

 
  ngOnChanges(changes: SimpleChanges): void {
    console.log('Post Card input changed', changes);
  }

 
  ngOnDestroy(): void {
    console.log('Post Card destroyed:', this.post?.id);
  }

  onDelete() {
    this.delete.emit(this.post.id);
  }

  get isLongPost(): boolean {
    return this.post.body.length > 100;
  }

  get shortBody(): string {
    return this.post.body.length > 80 ? this.post.body.substring(0, 80) + '...' : this.post.body;
  }
}
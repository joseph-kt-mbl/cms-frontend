import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzTableModule } from 'ng-zorro-antd/table';
import { Publisher } from '../../models/module.models';
import { PublisherService } from '../../services/publishers.mock.service';

@Component({
  selector: 'quranic-cms-publishers-list',
  standalone: true,
  imports: [CommonModule, RouterModule, NzTableModule, NzButtonModule, NzCardModule],
  templateUrl: './publishers-list.component.html',
  styleUrls: ['./publishers-list.component.less'],
})
export class PublishersListComponent implements OnInit {
  private readonly publisherService = inject(PublisherService);

  publishers = signal<Publisher[]>([]);
  loading = signal<boolean>(true);

  ngOnInit() {
    this.loading.set(true);
    this.publisherService.getPublishers().subscribe({
      next: (publishers) => this.publishers.set(publishers),
      error: () => this.loading.set(false),
      complete: () => this.loading.set(false),
    });
  }
}


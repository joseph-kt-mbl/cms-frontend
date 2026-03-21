import { CommonModule, isPlatformServer } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzDescriptionsComponent, NzDescriptionsItemComponent } from 'ng-zorro-antd/descriptions';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { filter, map } from 'rxjs';
import { ViewportService } from '../../../../../core/services/viewport.service';
import { Publisher } from '../../models/module.models';
import { PublisherService } from '../../services/publishers.mock.service';
import { PublisherEdit } from '../publisher-edit/publisher-edit';

@Component({
  selector: 'publisher-details',
  standalone: true,
  imports: [
    CommonModule,
    NzButtonModule,
    NzCardModule,
    NzDescriptionsComponent,
    PublisherEdit,
    NzDescriptionsItemComponent,
    NzGridModule,
  ],
  templateUrl: './publisher-details.component.html',
  styleUrls: ['./publisher-details.component.less'],
})
export class PublisherDetails implements OnInit {
  private readonly publisherService = inject(PublisherService);
  private readonly route = inject(ActivatedRoute);

  private readonly platformId = inject(PLATFORM_ID);
  private readonly viewportService = inject(ViewportService);

  isServer = isPlatformServer(this.platformId);

  id = '';
  publisher = signal<Publisher | null>(null);
  publisherLoading = signal<boolean>(true);

  ngOnInit() {
    this.route.queryParamMap.subscribe((params) => {
      this.isEditMode = params.get('mode') === 'edit';
    });

    this.route.paramMap
      .pipe(
        map((params) => params.get('id')),
        filter((id): id is string => !!id)
      )
      .subscribe((id) => {
        this.id = id;
        this.getPublisherDetails(id);
      });
  }

  getSkeletonArray() {
    if (this.isServer) {
      return [];
    }
    const count = this.viewportService.isMobile() ? 4 : 8;
    return Array.from({ length: count });
  }

  getPublisherDetails(id = this.id) {
    this.publisherLoading.set(true);
    this.publisherService.getPublisher(id).subscribe({
      next: (publisher) => {
        this.publisher.set(publisher);
        this.publisherLoading.set(false);
      },
      complete: () => this.publisherLoading.set(false),
      error: () => this.publisherLoading.set(false),
    });
  }
  getPublisherIconUrl(): string {
    const publisher = this.publisher();
    return publisher?.icon_url || '';
  }

  isEditMode = false;

  enableEdit() {
    this.isEditMode = true;
  }

  cancelEdit() {
    this.isEditMode = false;
  }

  updatePublisher(data: Partial<Publisher>) {
    const pub = this.publisher();
    if (!pub) return;

    this.publisherService.updatePublisher(pub.publisher_id, data).subscribe(() => {
      this.getPublisherDetails();
      this.isEditMode = false;
    });
  }
}

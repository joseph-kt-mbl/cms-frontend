import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { Publisher } from '../models/module.models';
import { MOCK_PUBLISHERS } from '../models/publisher.mock';

const STORAGE_KEY = 'qcms_mock_publishers';

@Injectable({
  providedIn: 'root',
})
export class PublisherService {
  private publishers: Publisher[];

  constructor() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      this.publishers = JSON.parse(stored) as Publisher[];
    } else {
      this.publishers = [...MOCK_PUBLISHERS];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.publishers));
    }
  }

  private persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.publishers));
  }

  getPublishers(): Observable<Publisher[]> {
    return of([...this.publishers]);
  }

  getPublisher(id: string): Observable<Publisher | null> {
    return of(this.publishers).pipe(
      map(
        (publishers: Publisher[]) =>
          publishers.find((pub: Publisher) => pub.publisher_id === parseInt(id, 10)) || null
      )
    );
  }

  updatePublisher(id: number, data: Partial<Publisher>): Observable<void> {
    const index = this.publishers.findIndex((pub) => pub.publisher_id === id);
    if (index !== -1) {
      this.publishers[index] = { ...this.publishers[index], ...data };
      this.persist();
    }
    return of(undefined);
  }

  deletePublisher(id: number): Observable<void> {
    const index = this.publishers.findIndex((pub) => pub.publisher_id === id);
    if (index !== -1) {
      this.publishers.splice(index, 1);
      this.persist();
    }
    return of(undefined);
  }
}

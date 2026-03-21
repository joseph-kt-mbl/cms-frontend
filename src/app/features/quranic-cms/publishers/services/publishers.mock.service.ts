import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { Publisher } from '../models/module.models';
import { MOCK_PUBLISHERS } from '../models/publisher.mock';

@Injectable({
  providedIn: 'root',
})
export class PublisherService {
  getPublishers(): Observable<Publisher[]> {
    return of(MOCK_PUBLISHERS);
  }

  getPublisher(id: string): Observable<Publisher | null> {
    return of(MOCK_PUBLISHERS).pipe(
      map(
        (publishers: Publisher[]) =>
          publishers.find((pub: Publisher) => pub.publisher_id === parseInt(id, 10)) || null
      )
    );
  }
  updatePublisher(id: number, data: Partial<Publisher>): Observable<void> {
    const index = MOCK_PUBLISHERS.findIndex((pub) => pub.publisher_id === id);
    if (index !== -1) {
      MOCK_PUBLISHERS[index] = { ...MOCK_PUBLISHERS[index], ...data };
    }
    return of(undefined);
  }

  deletePublisher(id: number): Observable<void> {
    const index = MOCK_PUBLISHERS.findIndex((pub) => pub.publisher_id === id);
    if (index !== -1) {
      MOCK_PUBLISHERS.splice(index, 1);
    }
    return of(undefined);
  }
}

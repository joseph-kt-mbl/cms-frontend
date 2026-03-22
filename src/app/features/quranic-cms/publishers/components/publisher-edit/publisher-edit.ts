import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { Publisher } from '../../models/module.models';
import { PublisherService } from '../../services/publishers.mock.service';

@Component({
  selector: 'publisher-edit',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzFormModule,
    NzGridModule,
    NzCardModule,
    NzInputModule,
    NzButtonModule,
    NzModalModule,
  ],
  templateUrl: './publisher-edit.html',
  styleUrls: ['./publisher-edit.less'],
})
export class PublisherEdit {
  private readonly router = inject(Router);
  private readonly publisherService = inject(PublisherService);
  private readonly modal = inject(NzModalService);
  private readonly message = inject(NzMessageService);
  @Input() publisher: Publisher | null = null;
  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  form!: FormGroup;
  fb = inject(FormBuilder);

  cancelEdit() {
    this.cancel.emit();
  }

  ngOnInit() {
    this.buildForm();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['publisher']) {
      this.buildForm();
    }
  }

  private buildForm() {
    if (!this.publisher) {
      return;
    }

    this.form = this.fb.group({
      name_ar: [this.publisher.name_ar, Validators.required],
      name_en: [this.publisher.name_en, Validators.required],
      description: [this.publisher.description ?? ''],
      country: [this.publisher.country ?? ''],
      foundation_year: [this.publisher.foundation_year ?? ''],
      website: [this.publisher.website ?? ''],
      contact_email: [this.publisher.contact_email ?? ''],
      address: [this.publisher.address ?? ''],
      content_type: [''],
      slug: [''],
    });
  }

  confirmDelete() {
    this.modal.confirm({
      nzTitle: 'تأكيد الحذف',
      nzContent: 'سيتم حذف هذا الناشر نهائياً، هل أنت متأكد؟',
      nzCancelText: 'إلغاء',
      nzOkText: 'حذف',
      nzOkDanger: true,
      nzOnOk: () => this.deletePublisher(),
    });
  }

  deletePublisher() {
    if (!this.publisher) {
      return;
    }

    this.publisherService.deletePublisher(this.publisher.publisher_id).subscribe(() => {
      this.message.success('تم حذف الناشر بنجاح');
      this.router.navigate(['/quranic-cms/publishers']);
    });
  }
  confirmSave() {
    if (!this.form.valid) return;
    this.modal.confirm({
      nzTitle: 'تأكيد التعديل',
      nzContent: 'هل أنت متأكد أنك تريد تعديل هذا الناشر؟',
      nzCancelText: 'إلغاء',
      nzOkText: 'تأكيد',
      nzIconType: '',
      nzOnOk: () => {
        this.save.emit(this.form.value); // parent handles the actual API call
      },
    });
  }
  confirmRemove() {
    if (!this.form.valid) return;
    this.modal.confirm({
      nzTitle: 'تأكيد الحذف',
      nzContent: 'هل أنت متأكد أنك تريد حذف هذا الناشر؟',
      nzCancelText: 'إلغاء',
      nzOkText: 'حذف',
      nzOkDanger: true,
      nzOnOk: () => this.deletePublisher(),
    });
  }
}

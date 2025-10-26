import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

export interface NewItemDialogData {
  type?: string;
}

@Component({
  standalone: true,
  selector: 'app-new-item-dialog',
  imports: [
    CommonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    ReactiveFormsModule
  ],
  template: `
    <div class="dialog-header">
      <h2 mat-dialog-title>
        <mat-icon>add</mat-icon>
        Add New Item
      </h2>
    </div>

    <mat-dialog-content>
      <form [formGroup]="itemForm" class="item-form">
        <div class="form-row">
          <mat-form-field appearance="outline">
            <mat-label>Item Type</mat-label>
            <mat-select formControlName="type" required>
              <mat-option value="quote">Quote</mat-option>
              <mat-option value="invoice">Invoice</mat-option>
              <mat-option value="inventory">Inventory</mat-option>
              <mat-option value="order">Order</mat-option>
              <mat-option value="company_need">Company Need</mat-option>
            </mat-select>
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field appearance="outline">
            <mat-label>Name/Title</mat-label>
            <input matInput formControlName="name" placeholder="Enter item name" required>
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field appearance="outline">
            <mat-label>Description</mat-label>
            <textarea matInput formControlName="description" placeholder="Enter description" rows="3"></textarea>
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field appearance="outline">
            <mat-label>Amount/Price</mat-label>
            <input matInput type="number" formControlName="amount" placeholder="0.00" step="0.01">
            <span matPrefix>$&nbsp;</span>
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field appearance="outline">
            <mat-label>Client/Company</mat-label>
            <input matInput formControlName="client" placeholder="Enter client or company name">
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field appearance="outline">
            <mat-label>Status</mat-label>
            <mat-select formControlName="status">
              <mat-option value="draft">Draft</mat-option>
              <mat-option value="pending">Pending</mat-option>
              <mat-option value="approved">Approved</mat-option>
              <mat-option value="completed">Completed</mat-option>
              <mat-option value="cancelled">Cancelled</mat-option>
            </mat-select>
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field appearance="outline">
            <mat-label>Due Date</mat-label>
            <input matInput type="date" formControlName="dueDate">
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field appearance="outline">
            <mat-label>Notes</mat-label>
            <textarea matInput formControlName="notes" placeholder="Additional notes" rows="2"></textarea>
          </mat-form-field>
        </div>
      </form>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button mat-raised-button color="primary" (click)="onSave()" [disabled]="itemForm.invalid">
        <mat-icon>save</mat-icon>
        Save Item
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .dialog-header {
      background: linear-gradient(135deg, #1a1a1a, #2a2a2a);
      color: white;
      padding: 20px;
      margin: -24px -24px 0 -24px;
    }

    .dialog-header h2 {
      margin: 0;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 1.5rem;
      font-weight: 600;
    }

    .item-form {
      padding: 20px 0;
    }

    .form-row {
      margin-bottom: 16px;
    }

    mat-form-field {
      width: 100%;
    }

    mat-dialog-actions {
      padding: 16px 24px;
      background: #f5f5f5;
      margin: 0 -24px -24px -24px;
    }

    mat-dialog-actions button {
      margin-left: 8px;
    }
  `]
})
export class NewItemDialogComponent {
  itemForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<NewItemDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: NewItemDialogData
  ) {
    this.itemForm = this.fb.group({
      type: ['', Validators.required],
      name: ['', Validators.required],
      description: [''],
      amount: [0],
      client: [''],
      status: ['draft'],
      dueDate: [''],
      notes: ['']
    });

    if (data.type) {
      this.itemForm.patchValue({ type: data.type });
    }
  }

  onSave() {
    if (this.itemForm.valid) {
      this.dialogRef.close({
        save: true,
        item: this.itemForm.value
      });
    }
  }

  onCancel() {
    this.dialogRef.close();
  }
}

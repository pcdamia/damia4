import { Component, Inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

export interface EmailDialogData {
  submission: {
    name: string;
    organisation: string;
    email: string;
  };
  subject: string;
  body: string;
}

@Component({
  standalone: true,
  selector: 'app-email-dialog',
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatCardModule,
    ReactiveFormsModule
  ],
  template: `
    <div class="email-dialog">
      <mat-card>
        <mat-card-header>
          <mat-card-title>
            <mat-icon>email</mat-icon>
            Send Email to {{data.submission.name}}
          </mat-card-title>
          <mat-card-subtitle>
            {{data.submission.organisation}} | {{data.submission.email}}
          </mat-card-subtitle>
        </mat-card-header>
        
        <mat-card-content>
          <form [formGroup]="emailForm" class="email-form">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Subject</mat-label>
              <input matInput formControlName="subject" placeholder="Email subject">
            </mat-form-field>
            
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Message</mat-label>
              <textarea 
                matInput 
                formControlName="body" 
                placeholder="Email message"
                rows="10"
                class="email-textarea">
              </textarea>
            </mat-form-field>
          </form>
        </mat-card-content>
        
        <mat-card-actions align="end">
          <button mat-button (click)="onCancel()">
            <mat-icon>close</mat-icon>
            Cancel
          </button>
          <button 
            mat-raised-button 
            color="primary" 
            (click)="onSend()"
            [disabled]="emailForm.invalid">
            <mat-icon>send</mat-icon>
            Send Email
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .email-dialog {
      padding: 0;
    }
    
    .email-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    
    .full-width {
      width: 100%;
    }
    
    .email-textarea {
      min-height: 200px;
      font-family: 'Courier New', monospace;
      line-height: 1.5;
    }
    
    mat-card-actions {
      padding: 16px;
      margin: 0;
    }
    
    mat-card-header {
      background-color: #f5f5f5;
      margin: 0;
      padding: 16px;
    }
    
    mat-card-title {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 0;
    }
    
    mat-card-subtitle {
      margin: 4px 0 0 0;
      color: #666;
    }
  `]
})
export class EmailDialogComponent {
  emailForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<EmailDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: EmailDialogData
  ) {
    this.emailForm = this.fb.group({
      subject: [data.subject, Validators.required],
      body: [data.body, Validators.required]
    });
  }

  onCancel() {
    this.dialogRef.close();
  }

  onSend() {
    if (this.emailForm.valid) {
      this.dialogRef.close({
        send: true,
        subject: this.emailForm.value.subject,
        body: this.emailForm.value.body
      });
    }
  }
}

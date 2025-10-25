import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { firebaseConfig } from '../../../environments/firebase.config';

@Component({
  standalone: true,
  selector: 'app-contact',
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatSnackBarModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  isSubmitting = signal(false);
  submitSuccess = signal(false);
  private firestore: any;
  readonly form: any;

  constructor(
    private readonly fb: FormBuilder,
    private readonly snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required]],
      title: ['', [Validators.required]],
      organisation: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      message: ['', [Validators.required, Validators.minLength(20)]]
    });
    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    this.firestore = getFirestore(app);
  }

  get name() {
    return this.form.get('name');
  }

  get title() {
    return this.form.get('title');
  }

  get organisation() {
    return this.form.get('organisation');
  }

  get email() {
    return this.form.get('email');
  }

  get phone() {
    return this.form.get('phone');
  }

  get message() {
    return this.form.get('message');
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    try {
      const contactData = {
        ...this.form.value,
        timestamp: new Date(),
        status: 'new'
      };

      const contactsRef = collection(this.firestore, 'contacts');
      await addDoc(contactsRef, contactData);

      this.submitSuccess.set(true);
      this.form.reset();
      
      this.snackBar.open('Thank you! We\'ll get back to you within 24 hours.', 'Close', {
        duration: 5000,
        panelClass: ['success-snackbar']
      });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      this.snackBar.open('Sorry, there was an error. Please try again or call us directly.', 'Close', {
        duration: 5000,
        panelClass: ['error-snackbar']
      });
    } finally {
      this.isSubmitting.set(false);
    }
  }
}

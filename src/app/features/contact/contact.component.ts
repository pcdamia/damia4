import { Component, signal, OnInit, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { RouterModule } from '@angular/router';
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { firebaseConfig } from '../../../environments/firebase.config';
import { GaTrackingService } from '../../services/ga-tracking.service';

@Component({
  standalone: true,
  selector: 'app-contact',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatSnackBarModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit, OnDestroy {
  isSubmitting = signal(false);
  submitSuccess = signal(false);
  recaptchaVerified = signal(false);
  verificationAnswer: number | null = null;
  private firestore: any;
  private correctAnswer = 5; // 2 + 3 = 5
  readonly form: any;
  private platformId = inject(PLATFORM_ID);

  constructor(
    private readonly fb: FormBuilder,
    private readonly snackBar: MatSnackBar,
    private readonly ga: GaTrackingService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required]],
      title: ['', [Validators.required]],
      organisation: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      message: ['', [Validators.required, Validators.minLength(20)]]
    });
    
    if (isPlatformBrowser(this.platformId)) {
      // Initialize Firebase safely
      const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
      this.firestore = getFirestore(app);
    }
  }

  ngOnInit() {
    // Simple verification - no external dependencies needed
  }

  ngOnDestroy() {
    // Cleanup if needed
  }

  checkVerification() {
    if (this.verificationAnswer === this.correctAnswer) {
      this.recaptchaVerified.set(true);
    } else {
      this.recaptchaVerified.set(false);
    }
  }

  isVerificationCorrect(): boolean {
    return this.verificationAnswer === this.correctAnswer;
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

    if (!this.recaptchaVerified()) {
      this.snackBar.open('Please complete the security verification by answering the math question.', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    this.isSubmitting.set(true);

    try {
      const formData = this.form.value;
      
      // Save contact form submission to Firestore
      const contactData = {
        name: formData.name,
        title: formData.title,
        organisation: formData.organisation,
        email: formData.email,
        phone: formData.phone || null,
        message: formData.message,
        submittedAt: new Date(),
        status: 'new'
      };

      // Save to contacts collection
      const contactsRef = collection(this.firestore, 'contacts');
      await addDoc(contactsRef, contactData);

      this.ga.trackEvent('generate_lead', 'engagement', 'contact_form');

      this.submitSuccess.set(true);
      this.form.reset();
      this.recaptchaVerified.set(false);
      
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

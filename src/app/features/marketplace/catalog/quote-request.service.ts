import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import { Firestore, addDoc, collection, getFirestore } from 'firebase/firestore';
import { firebaseConfig } from '../../../../environments/firebase.config';
import { QuoteLine } from './quote-list.service';

export interface QuoteContact {
  name: string;
  organisation: string;
  title: string;
  email: string;
  phone: string;
  notes: string;
}

/** Writes quote requests to Firestore; a Cloud Function emails the team and the requester. */
@Injectable({ providedIn: 'root' })
export class QuoteRequestService {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private firestore?: Firestore;

  async submit(contact: QuoteContact, lines: QuoteLine[]): Promise<void> {
    if (!this.browser) throw new Error('Quote requests can only be sent from the browser.');
    await addDoc(collection(this.db(), 'marketplace_quotes'), {
      name: contact.name.trim(),
      organisation: contact.organisation.trim(),
      title: contact.title.trim(),
      email: contact.email.trim(),
      phone: contact.phone.trim(),
      notes: contact.notes.trim(),
      items: lines.map(({ partNumber, title, manufacturer, qty }) => ({ partNumber, title, manufacturer, qty })),
      submittedAt: new Date(),
      status: 'new',
      source: 'marketplace',
    });
  }

  private db(): Firestore {
    if (!this.firestore) {
      const app: FirebaseApp = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
      this.firestore = getFirestore(app);
    }
    return this.firestore;
  }
}

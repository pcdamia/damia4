import { Component, OnInit, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, query, orderBy, onSnapshot } from 'firebase/firestore';
import { firebaseConfig } from '../../../environments/firebase.config';

export interface FinanceItem {
  id: string;
  type: string;
  name: string;
  description: string;
  amount: number;
  client: string;
  status: string;
  dueDate: string;
  notes: string;
  createdAt: Date;
}

@Component({
  standalone: true,
  selector: 'app-finance',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTableModule,
    MatChipsModule,
    MatSnackBarModule,
    MatCheckboxModule,
    MatRadioModule,
    ReactiveFormsModule
  ],
  templateUrl: './finance.component.html',
  styleUrls: ['./finance.component.scss']
})
export class FinanceComponent implements OnInit {
  // Data signals
  quotes = signal<FinanceItem[]>([]);
  invoices = signal<FinanceItem[]>([]);
  inventory = signal<FinanceItem[]>([]);
  orders = signal<FinanceItem[]>([]);
  companyNeeds = signal<FinanceItem[]>([]);

  // Forms
  quoteForm: FormGroup;
  invoiceForm: FormGroup;
  inventoryForm: FormGroup;
  orderForm: FormGroup;
  companyNeedForm: FormGroup;

  private firestore: any;
  private platformId = inject(PLATFORM_ID);

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    if (isPlatformBrowser(this.platformId)) {
      // Initialize Firebase
      const app = initializeApp(firebaseConfig);
      this.firestore = getFirestore(app);
    }

    // Initialize forms
    this.quoteForm = this.fb.group({
      name: ['', Validators.required],
      client: ['', Validators.required],
      items: this.fb.array([this.createItemFormGroup()])
    });

    this.invoiceForm = this.fb.group({
      name: ['', Validators.required],
      client: ['', Validators.required],
      items: this.fb.array([this.createItemFormGroup()])
    });

    this.inventoryForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      amount: [0, Validators.required]
    });

    this.orderForm = this.fb.group({
      name: ['', Validators.required],
      client: ['', Validators.required],
      amount: [0, Validators.required],
      description: ['']
    });

    this.companyNeedForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      amount: [0, Validators.required]
    });
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadData();
    }
  }

  loadData() {
    if (!isPlatformBrowser(this.platformId)) return;
    // Load quotes
    const quotesRef = collection(this.firestore, 'quotes');
    const quotesQuery = query(quotesRef, orderBy('createdAt', 'desc'));
    onSnapshot(quotesQuery, (snapshot) => {
      const quotes = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data()['createdAt']?.toDate() || new Date()
      })) as FinanceItem[];
      this.quotes.set(quotes);
    });

    // Load invoices
    const invoicesRef = collection(this.firestore, 'invoices');
    const invoicesQuery = query(invoicesRef, orderBy('createdAt', 'desc'));
    onSnapshot(invoicesQuery, (snapshot) => {
      const invoices = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data()['createdAt']?.toDate() || new Date()
      })) as FinanceItem[];
      this.invoices.set(invoices);
    });

    // Load inventory
    const inventoryRef = collection(this.firestore, 'inventory');
    const inventoryQuery = query(inventoryRef, orderBy('createdAt', 'desc'));
    onSnapshot(inventoryQuery, (snapshot) => {
      const inventory = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data()['createdAt']?.toDate() || new Date()
      })) as FinanceItem[];
      this.inventory.set(inventory);
    });

    // Load orders
    const ordersRef = collection(this.firestore, 'orders');
    const ordersQuery = query(ordersRef, orderBy('createdAt', 'desc'));
    onSnapshot(ordersQuery, (snapshot) => {
      const orders = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data()['createdAt']?.toDate() || new Date()
      })) as FinanceItem[];
      this.orders.set(orders);
    });

    // Load company needs
    const companyNeedsRef = collection(this.firestore, 'company_needs');
    const companyNeedsQuery = query(companyNeedsRef, orderBy('createdAt', 'desc'));
    onSnapshot(companyNeedsQuery, (snapshot) => {
      const companyNeeds = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data()['createdAt']?.toDate() || new Date()
      })) as FinanceItem[];
      this.companyNeeds.set(companyNeeds);
    });
  }

  async onSubmit(type: string) {
    if (!isPlatformBrowser(this.platformId)) return;
    let form: FormGroup;
    let collectionName: string;

    switch (type) {
      case 'quote':
        form = this.quoteForm;
        collectionName = 'quotes';
        break;
      case 'invoice':
        form = this.invoiceForm;
        collectionName = 'invoices';
        break;
      case 'inventory':
        form = this.inventoryForm;
        collectionName = 'inventory';
        break;
      case 'order':
        form = this.orderForm;
        collectionName = 'orders';
        break;
      case 'company_need':
        form = this.companyNeedForm;
        collectionName = 'company_needs';
        break;
      default:
        return;
    }

    if (form.valid) {
      try {
        const itemData = {
          ...form.value,
          type: type,
          status: 'draft',
          createdAt: new Date()
        };

        const collectionRef = collection(this.firestore, collectionName);
        await addDoc(collectionRef, itemData);

        form.reset();
        this.snackBar.open(`${type.charAt(0).toUpperCase() + type.slice(1)} added successfully!`, 'Close', { duration: 3000 });
      } catch (error) {
        console.error('Error adding item:', error);
        this.snackBar.open('Error adding item. Please try again.', 'Close', { duration: 3000 });
      }
    }
  }

  getStatusColor(status: string): string {
    const statusColors: { [key: string]: string } = {
      'draft': 'warn',
      'pending': 'accent',
      'approved': 'primary',
      'completed': 'primary',
      'cancelled': 'warn'
    };
    return statusColors[status] || 'warn';
  }

  showQuotesList() {
    this.snackBar.open(`Showing ${this.quotes().length} quotes`, 'Close', { duration: 2000 });
    // Here you could open a dialog or navigate to a detailed quotes page
  }

  showInvoicesList() {
    this.snackBar.open(`Showing ${this.invoices().length} invoices`, 'Close', { duration: 2000 });
    // Here you could open a dialog or navigate to a detailed invoices page
  }

  // FormArray management methods
  createItemFormGroup(): FormGroup {
    return this.fb.group({
      itemName: ['', Validators.required],
      category: ['', Validators.required],
      amount: [0, Validators.required],
      oneTimePurchase: [false],
      recurringPurchase: [false],
      recurringFrequency: [''],
      description: ['']
    });
  }

  getQuoteItems(): FormArray {
    return this.quoteForm.get('items') as FormArray;
  }

  getInvoiceItems(): FormArray {
    return this.invoiceForm.get('items') as FormArray;
  }

  addQuoteItem(): void {
    this.getQuoteItems().push(this.createItemFormGroup());
  }

  addInvoiceItem(): void {
    this.getInvoiceItems().push(this.createItemFormGroup());
  }

  removeQuoteItem(index: number): void {
    if (this.getQuoteItems().length > 1) {
      this.getQuoteItems().removeAt(index);
    }
  }

  removeInvoiceItem(index: number): void {
    if (this.getInvoiceItems().length > 1) {
      this.getInvoiceItems().removeAt(index);
    }
  }

  goBackToAdmin(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.location.href = '/damtech/admin';
    }
  }
}

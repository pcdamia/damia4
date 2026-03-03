import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ReactiveFormsModule, FormBuilder, Validators, FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { firebaseConfig } from '../../../environments/firebase.config';

interface MarketplaceItem {
  id: string;
  name: string;
  description: string;
  category: string;
  price?: string;
  image: string;
  specifications?: string[];
}

@Component({
  standalone: true,
  selector: 'app-marketplace',
  imports: [
    CommonModule,
    MatIconModule,
    RouterModule,
    MatButtonModule,
    MatSnackBarModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './marketplace.component.html',
  styleUrls: ['./marketplace.component.scss']
})
export class MarketplaceComponent implements OnInit {
  cart = signal<Map<string, number>>(new Map()); // itemId -> quantity
  isSubmitting = signal(false);
  recaptchaVerified = signal(false);
  verificationAnswer: number | null = null;
  showQuoteForm = signal(false);
  private firestore: any;
  private correctAnswer = 7; // 3 + 4 = 7
  quoteForm: any;

  readonly items: MarketplaceItem[] = [
    {
      id: 'laptop-dell-latitude',
      name: 'Dell Latitude 5540',
      description: 'Business-grade laptop with Intel Core i7, 16GB RAM, 512GB SSD. Perfect for professional use.',
      category: 'Laptops',
      price: 'Starting at $899',
      image: 'assets/marketplace/laptop-placeholder.png',
      specifications: ['Intel Core i7', '16GB RAM', '512GB SSD', '15.6" Display', 'Windows 11 Pro']
    },
    {
      id: 'monitor-dell-ultrasharp',
      name: 'Dell UltraSharp 27" Monitor',
      description: '4K UHD display with USB-C connectivity. Ideal for design work and productivity.',
      category: 'Monitors',
      price: 'Starting at $399',
      image: 'assets/marketplace/monitor-placeholder.png',
      specifications: ['27" 4K UHD', 'USB-C', 'IPS Panel', '99% sRGB', 'VESA Mount']
    },
    {
      id: 'network-switch-cisco',
      name: 'Cisco Catalyst 2960-X Switch',
      description: '24-port managed switch with PoE+ support. Enterprise-grade networking solution.',
      category: 'Networking',
      price: 'Starting at $1,299',
      image: 'assets/marketplace/switch-placeholder.png',
      specifications: ['24 Ports', 'PoE+ Support', 'Managed', 'Gigabit Ethernet', 'Layer 2']
    },
    {
      id: 'server-hp-proliant',
      name: 'HP ProLiant DL380 Gen10',
      description: 'Rack server with dual processors, ideal for virtualization and enterprise applications.',
      category: 'Servers',
      price: 'Starting at $2,499',
      image: 'assets/marketplace/server-placeholder.png',
      specifications: ['Dual Xeon Processors', '32GB RAM', 'RAID Controller', '1U Rack', 'Redundant PSU']
    },
    {
      id: 'access-point-ubiquiti',
      name: 'Ubiquiti UniFi Access Point',
      description: 'Wi-Fi 6 access point with mesh support. Perfect for office and school deployments.',
      category: 'Networking',
      price: 'Starting at $179',
      image: 'assets/marketplace/ap-placeholder.png',
      specifications: ['Wi-Fi 6', 'Mesh Support', 'PoE Powered', 'Cloud Managed', '300+ Clients']
    },
    {
      id: 'tablet-ipad-pro',
      name: 'iPad Pro 12.9"',
      description: 'Apple iPad Pro with M2 chip. Excellent for education and creative professionals.',
      category: 'Tablets',
      price: 'Starting at $1,099',
      image: 'assets/marketplace/tablet-placeholder.png',
      specifications: ['M2 Chip', '12.9" Display', '128GB Storage', '5G Option', 'Apple Pencil Support']
    },
    {
      id: 'printer-hp-laserjet',
      name: 'HP LaserJet Pro M404dn',
      description: 'Monochrome laser printer with duplex printing. Reliable office printing solution.',
      category: 'Printers',
      price: 'Starting at $249',
      image: 'assets/marketplace/printer-placeholder.png',
      specifications: ['Monochrome Laser', 'Duplex Printing', 'Network Ready', '38 ppm', '250-Sheet Tray']
    },
    {
      id: 'storage-nas-synology',
      name: 'Synology DiskStation DS920+',
      description: '4-bay NAS with quad-core processor. Perfect for backup and file sharing.',
      category: 'Storage',
      price: 'Starting at $549',
      image: 'assets/marketplace/nas-placeholder.png',
      specifications: ['4-Bay', 'Quad-Core CPU', '4GB RAM', 'RAID Support', 'Cloud Sync']
    }
  ];

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    this.firestore = getFirestore(app);
  }

  ngOnInit() {
    // Initialize form
    this.quoteForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      organisation: ['', [Validators.required]],
      message: ['']
    });
  }

  addToCart(itemId: string): void {
    const currentCart = new Map(this.cart());
    const currentQty = currentCart.get(itemId) || 0;
    currentCart.set(itemId, currentQty + 1);
    this.cart.set(currentCart);
    this.snackBar.open('Item added to cart', 'Close', {
      duration: 2000,
      panelClass: ['success-snackbar']
    });
  }

  removeFromCart(itemId: string): void {
    const currentCart = new Map(this.cart());
    const currentQty = currentCart.get(itemId) || 0;
    if (currentQty > 1) {
      currentCart.set(itemId, currentQty - 1);
    } else {
      currentCart.delete(itemId);
    }
    this.cart.set(currentCart);
  }

  getCartQuantity(itemId: string): number {
    return this.cart().get(itemId) || 0;
  }

  getCartItems(): Array<{ item: MarketplaceItem; quantity: number }> {
    const cartMap = this.cart();
    return this.items
      .filter(item => cartMap.has(item.id))
      .map(item => ({
        item,
        quantity: cartMap.get(item.id)!
      }));
  }

  getCartTotal(): number {
    return this.getCartItems().length;
  }

  clearCart(): void {
    this.cart.set(new Map());
  }

  toggleQuoteForm(): void {
    if (this.getCartTotal() === 0) {
      this.snackBar.open('Please add items to your cart first', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }
    this.showQuoteForm.set(!this.showQuoteForm());
  }

  checkVerification(): void {
    if (this.verificationAnswer === this.correctAnswer) {
      this.recaptchaVerified.set(true);
    } else {
      this.recaptchaVerified.set(false);
    }
  }

  isVerificationCorrect(): boolean {
    return this.verificationAnswer === this.correctAnswer;
  }

  async submitQuoteRequest(): Promise<void> {
    if (this.quoteForm.invalid) {
      this.quoteForm.markAllAsTouched();
      return;
    }

    if (!this.recaptchaVerified()) {
      this.snackBar.open('Please complete the security verification', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    if (this.getCartTotal() === 0) {
      this.snackBar.open('Your cart is empty', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    this.isSubmitting.set(true);

    try {
      const cartItems = this.getCartItems();
      const quoteData = {
        ...this.quoteForm.value,
        items: cartItems.map(ci => ({
          itemId: ci.item.id,
          itemName: ci.item.name,
          itemCategory: ci.item.category,
          quantity: ci.quantity,
          price: ci.item.price
        })),
        totalItems: this.getCartTotal(),
        submittedAt: new Date(),
        status: 'new'
      };

      // Save to Firestore
      const quotesRef = collection(this.firestore, 'marketplace_quotes');
      await addDoc(quotesRef, quoteData);

      // Show success message
      this.snackBar.open('Quote request submitted successfully! We\'ll contact you soon.', 'Close', {
        duration: 5000,
        panelClass: ['success-snackbar']
      });

      // Reset form and cart
      this.quoteForm.reset();
      this.clearCart();
      this.showQuoteForm.set(false);
      this.recaptchaVerified.set(false);
      this.verificationAnswer = null;
    } catch (error) {
      console.error('Error submitting quote request:', error);
      this.snackBar.open('Sorry, there was an error submitting your request. Please try again.', 'Close', {
        duration: 5000,
        panelClass: ['error-snackbar']
      });
    } finally {
      this.isSubmitting.set(false);
    }
  }

  get name() {
    return this.quoteForm.get('name');
  }

  get email() {
    return this.quoteForm.get('email');
  }

  get phone() {
    return this.quoteForm.get('phone');
  }

  get organisation() {
    return this.quoteForm.get('organisation');
  }

  get message() {
    return this.quoteForm.get('message');
  }
}


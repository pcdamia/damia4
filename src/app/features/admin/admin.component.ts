import { Component, OnInit, OnDestroy, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { DragDropModule, CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, query, orderBy, onSnapshot, doc, updateDoc, addDoc } from 'firebase/firestore';
import { getAuth, signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { firebaseConfig } from '../../../environments/firebase.config';
import { EmailDialogComponent } from './email-dialog.component';
import { NewItemDialogComponent } from './new-item-dialog.component';
import { AnalyticsService, AnalyticsData } from '../../services/analytics.service';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartType, Chart, registerables } from 'chart.js';

// Register Chart.js components
if (typeof window !== 'undefined') {
  Chart.register(...registerables);
}

export interface ContactSubmission {
  id: string;
  name: string;
  title: string;
  organisation: string;
  email: string;
  phone?: string;
  message: string;
  submittedAt: Date;
  status: 'new' | 'contacted' | 'completed';
}

export interface Company {
  id: string;
  name: string;
  contactPerson: string;
  contactTitle: string;
  email: string;
  phone?: string;
  addedAt: Date;
  source: string;
  status: string;
}

export interface MarketplaceQuote {
  id: string;
  name: string;
  email: string;
  phone?: string;
  organisation: string;
  message?: string;
  items: Array<{ itemName: string; quantity: number }>;
  submittedAt: Date;
  status: string;
}

@Component({
  standalone: true,
  selector: 'app-admin',
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatChipsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    DragDropModule,
    BaseChartDirective
  ],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit, OnDestroy {
  displayedColumns: string[] = ['name', 'title', 'organisation', 'email', 'phone', 'submittedAt', 'status', 'actions'];
  dataSource: ContactSubmission[] = [];
  selectedSubmission = signal<ContactSubmission | null>(null);
  
  // Companies table
  companyColumns: string[] = ['name', 'contactPerson', 'contactTitle', 'email', 'phone', 'addedAt', 'status', 'actions'];
  companiesDataSource: Company[] = [];
  selectedCompany = signal<Company | null>(null);

  // Marketplace Quotes table
  quoteColumns: string[] = ['name', 'organisation', 'items', 'submittedAt', 'status', 'actions'];
  quotesDataSource: MarketplaceQuote[] = [];
  selectedQuote = signal<MarketplaceQuote | null>(null);
  
  user = signal<User | null>(null);
  isLoading = signal(false);
  isAuthenticated = signal(false);
  
  // Email generation
  emailSubject = signal('');
  emailBody = signal('');
  isGeneratingEmail = signal(false);
  
  // Pagination
  pageSize = signal(10);
  pageIndex = signal(0);
  totalItems = signal(0);
  
  // Card ordering
  cardOrder = signal([
    'user-card',
    'analytics-card',
    'site-visits-card',
    'traffic-sources-card',
    'top-pages-card',
    'engagement-metrics-card',
    'error-logs-card',
    'form-entries-card',
    'contacts-leads-card',
    'email-templates-card',
    'active-users-card',
    'finance-card',
    'marketplace-quotes-card',
    'admin-settings-card'
  ]);
  
  // Error modal
  selectedError = signal<any>(null);
  
  // Analytics data
  analyticsData = signal<AnalyticsData | null>(null);
  isAnalyticsLoading = signal(false);
  
  // Chart configurations
  public lineChartType: 'line' = 'line';
  public barChartType: 'bar' = 'bar';
  public doughnutChartType: 'doughnut' = 'doughnut';
  
  public siteVisitsChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [],
        label: 'Page Views',
        borderColor: '#ef8354',
        backgroundColor: 'rgba(239, 131, 84, 0.1)',
        tension: 0.4,
        fill: true,
        yAxisID: 'y'
      },
      {
        data: [],
        label: 'Sessions',
        borderColor: '#bfc0c0',
        backgroundColor: 'rgba(191, 192, 192, 0.1)',
        tension: 0.4,
        fill: false,
        yAxisID: 'y'
      },
      {
        data: [],
        label: 'Users',
        borderColor: '#4a90e2',
        backgroundColor: 'rgba(74, 144, 226, 0.1)',
        tension: 0.4,
        fill: false,
        yAxisID: 'y'
      }
    ]
  };
  
  public siteVisitsChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          color: 'rgba(251, 254, 251, 0.9)',
          padding: 15,
          font: {
            size: 11
          },
          usePointStyle: true
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'rgba(251, 254, 251, 0.9)',
        bodyColor: 'rgba(251, 254, 251, 0.9)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: 'rgba(251, 254, 251, 0.7)',
          font: {
            size: 10
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      },
      x: {
        ticks: {
          color: 'rgba(251, 254, 251, 0.7)',
          font: {
            size: 10
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      }
    }
  };
  
  public trafficSourcesChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: [],
    datasets: [{
      data: [],
      backgroundColor: [
        '#ef8354',
        '#bfc0c0',
        '#2d3142',
        '#4a90e2',
        '#50c878'
      ]
    }]
  };
  
  public trafficSourcesChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: 'rgba(251, 254, 251, 0.9)',
          padding: 15,
          font: {
            size: 12
          }
        }
      }
    }
  };
  
  public topPagesChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [{
      data: [],
      label: 'Page Views',
      backgroundColor: '#ef8354',
      borderColor: '#ef8354',
      borderWidth: 1
    }]
  };
  
  public topPagesChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        beginAtZero: true,
        ticks: {
          color: 'rgba(251, 254, 251, 0.7)'
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      },
      y: {
        ticks: {
          color: 'rgba(251, 254, 251, 0.7)'
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      }
    }
  };
  
  private firestore: any;
  private auth: any;
  private unsubscribe: (() => void) | null = null;
  private platformId = inject(PLATFORM_ID);

  constructor(
    private snackBar: MatSnackBar, 
    private dialog: MatDialog,
    private analyticsService: AnalyticsService
  ) {
    if (isPlatformBrowser(this.platformId)) {
      // Initialize Firebase
      const app = initializeApp(firebaseConfig);
      this.firestore = getFirestore(app);
      this.auth = getAuth(app);
    }
  }

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    // Listen for auth state changes
    onAuthStateChanged(this.auth, (user) => {
      this.user.set(user);
      this.isAuthenticated.set(!!user);
      
      if (user) {
        this.loadSubmissions();
        this.loadCompanies();
        this.loadMarketplaceQuotes();
        // Don't auto-load analytics - user must click button to authenticate
        // this.loadAnalyticsData();
      } else {
        this.dataSource = [];
        this.companiesDataSource = [];
        this.quotesDataSource = [];
        this.analyticsData.set(null);
        this.selectedSubmission.set(null);
        this.selectedCompany.set(null);
        this.selectedQuote.set(null);
      }
    });
  }

  ngOnDestroy() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }

  async signInWithGoogle() {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      this.isLoading.set(true);
      const provider = new GoogleAuthProvider();
      await signInWithPopup(this.auth, provider);
      this.snackBar.open('Successfully signed in!', 'Close', { duration: 3000 });
    } catch (error) {
      console.error('Sign in error:', error);
      this.snackBar.open('Sign in failed. Please try again.', 'Close', { duration: 3000 });
    } finally {
      this.isLoading.set(false);
    }
  }

  async signOut() {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      await signOut(this.auth);
      this.snackBar.open('Signed out successfully', 'Close', { duration: 3000 });
    } catch (error) {
      console.error('Sign out error:', error);
    }
  }

  private loadSubmissions() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.isLoading.set(true);
    
    const contactsRef = collection(this.firestore, 'contacts');
    const q = query(contactsRef, orderBy('submittedAt', 'desc'));
    
    this.unsubscribe = onSnapshot(q, (snapshot) => {
      this.dataSource = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        submittedAt: doc.data()['submittedAt']?.toDate() || new Date()
      })) as ContactSubmission[];
      
      this.isLoading.set(false);
    }, (error) => {
      console.error('Error loading submissions:', error);
      this.snackBar.open('Error loading submissions', 'Close', { duration: 3000 });
      this.isLoading.set(false);
    });
  }

  private loadCompanies() {
    if (!isPlatformBrowser(this.platformId)) return;
    const companiesRef = collection(this.firestore, 'companies');
    const q = query(companiesRef, orderBy('addedAt', 'desc'));
    
    onSnapshot(q, (snapshot) => {
      this.companiesDataSource = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        addedAt: doc.data()['addedAt']?.toDate() || new Date()
      })) as Company[];
    }, (error) => {
      console.error('Error loading companies:', error);
      this.snackBar.open('Error loading companies', 'Close', { duration: 3000 });
    });
  }

  private loadMarketplaceQuotes() {
    if (!isPlatformBrowser(this.platformId)) return;
    const quotesRef = collection(this.firestore, 'marketplace_quotes');
    const q = query(quotesRef, orderBy('submittedAt', 'desc'));
    
    onSnapshot(q, (snapshot) => {
      this.quotesDataSource = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        submittedAt: doc.data()['submittedAt']?.toDate() || new Date()
      })) as MarketplaceQuote[];
    }, (error) => {
      console.error('Error loading marketplace quotes:', error);
    });
  }

  async loadAnalyticsData() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.isAnalyticsLoading.set(true);
    try {
      // Force authentication when user clicks the button
      const data = await this.analyticsService.fetchAnalyticsData(undefined, true);
      if (data) {
        this.analyticsData.set(data);
        this.updateCharts(data);
        this.snackBar.open('✅ Successfully connected to Google Analytics!', 'Close', { 
          duration: 3000,
          panelClass: ['success-snackbar']
        });
      } else {
        // Analytics service not fully initialized or user cancelled
        console.warn('Analytics data not available - user may need to authenticate');
        // Set to null so UI shows prompt
        this.analyticsData.set(null);
      }
    } catch (error) {
      console.error('Error loading analytics data:', error);
      this.snackBar.open('Failed to connect to Google Analytics. Please try again.', 'Close', { 
        duration: 4000,
        panelClass: ['error-snackbar']
      });
      // Set to null on error so UI doesn't stay in loading state
      this.analyticsData.set(null);
    } finally {
      this.isAnalyticsLoading.set(false);
    }
  }
  
  private updateCharts(data: AnalyticsData) {
    if (!isPlatformBrowser(this.platformId)) return;
    // Update site visits line chart with mock time series data for multiple metrics
    const basePageViews = data.pageViews;
    const baseSessions = data.sessions;
    const baseUsers = data.users;
    
    this.siteVisitsChartData = {
      ...this.siteVisitsChartData,
      datasets: [
        {
          ...this.siteVisitsChartData.datasets[0],
          data: [
            Math.floor(basePageViews * 0.7),
            Math.floor(basePageViews * 0.85),
            Math.floor(basePageViews * 0.9),
            Math.floor(basePageViews * 0.95),
            Math.floor(basePageViews * 1.0),
            Math.floor(basePageViews * 0.8),
            Math.floor(basePageViews * 0.75)
          ]
        },
        {
          ...this.siteVisitsChartData.datasets[1],
          data: [
            Math.floor(baseSessions * 0.7),
            Math.floor(baseSessions * 0.85),
            Math.floor(baseSessions * 0.9),
            Math.floor(baseSessions * 0.95),
            Math.floor(baseSessions * 1.0),
            Math.floor(baseSessions * 0.8),
            Math.floor(baseSessions * 0.75)
          ]
        },
        {
          ...this.siteVisitsChartData.datasets[2],
          data: [
            Math.floor(baseUsers * 0.7),
            Math.floor(baseUsers * 0.85),
            Math.floor(baseUsers * 0.9),
            Math.floor(baseUsers * 0.95),
            Math.floor(baseUsers * 1.0),
            Math.floor(baseUsers * 0.8),
            Math.floor(baseUsers * 0.75)
          ]
        }
      ]
    };
    
    // Update traffic sources doughnut chart
    if (data.trafficSources && data.trafficSources.length > 0) {
      this.trafficSourcesChartData = {
        labels: data.trafficSources.map(s => s.source),
        datasets: [{
          data: data.trafficSources.map(s => s.sessions),
          backgroundColor: [
            '#ef8354',
            '#bfc0c0',
            '#2d3142',
            '#4a90e2',
            '#50c878',
            '#f39c12',
            '#9b59b6'
          ]
        }]
      };
    }
    
    // Update top pages bar chart
    if (data.topPages && data.topPages.length > 0) {
      this.topPagesChartData = {
        labels: data.topPages.map(p => p.page.length > 20 ? p.page.substring(0, 20) + '...' : p.page),
        datasets: [{
          data: data.topPages.map(p => p.views),
          label: 'Page Views',
          backgroundColor: '#ef8354',
          borderColor: '#ef8354',
          borderWidth: 1
        }]
      };
    }
  }

  async updateStatus(id: string, status: 'new' | 'contacted' | 'completed') {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      const docRef = doc(this.firestore, 'contacts', id);
      await updateDoc(docRef, { status });
      this.snackBar.open('Status updated successfully', 'Close', { duration: 2000 });
    } catch (error) {
      console.error('Error updating status:', error);
      this.snackBar.open('Error updating status', 'Close', { duration: 3000 });
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'new': return 'primary';
      case 'contacted': return 'accent';
      case 'completed': return 'warn';
      default: return 'primary';
    }
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  }

  getPagesPerSession(): string {
    const data = this.analyticsData();
    if (!data || !data.sessions || data.sessions === 0) {
      return '0';
    }
    return (data.pageViews / data.sessions).toFixed(1);
  }

  getTrafficSourceColor(index: number): string {
    const colors = [
      '#ef8354',
      '#bfc0c0',
      '#2d3142',
      '#4a90e2',
      '#50c878',
      '#f39c12',
      '#9b59b6'
    ];
    return colors[index % colors.length];
  }

  selectSubmission(submission: ContactSubmission) {
    this.selectedSubmission.set(submission);
  }

  selectCompany(company: Company) {
    this.selectedCompany.set(company);
  }

  selectQuote(quote: MarketplaceQuote) {
    this.selectedQuote.set(quote);
    this.selectedSubmission.set(null);
    this.selectedCompany.set(null);
  }

  getCurrentDate(): Date {
    return new Date();
  }

  // Email generation methods
  generateEmail(submission: ContactSubmission) {
    this.emailSubject.set(`Re: Your inquiry to Damia Technologies`);
    this.emailBody.set(`Dear ${submission.name},\n\nThank you for your interest in Damia Technologies. We have reviewed your inquiry and would like to discuss how we can help your organization.\n\nBased on your message:\n"${submission.message}"\n\nWe believe our services can provide significant value to ${submission.organisation}. We would like to schedule a brief call to discuss your specific needs and how we can assist you.\n\nPlease let us know your availability for a 15-30 minute conversation this week.\n\nBest regards,\nThe Damia Technologies Team\n\n---\nDamia Technologies\n1205 Atlantic Ave, Brooklyn, NY 11216\nPhone: +1 929 224 4099\nEmail: contact@damiatech.com`);
    
    this.openEmailDialog(submission);
  }

  openEmailDialog(submission: ContactSubmission | { name: string; organisation: string; email: string; }, subject?: string, body?: string) {
    const dialogRef = this.dialog.open(EmailDialogComponent, {
      width: '600px',
      data: {
        submission: submission,
        subject: subject || this.emailSubject(),
        body: body || this.emailBody()
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && result.send) {
        this.sendEmail(submission, result.subject, result.body);
      }
    });
  }

  async sendEmail(submission: ContactSubmission | { name: string; organisation: string; email: string; }, subject: string, body: string) {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      this.isGeneratingEmail.set(true);
      
      // Create email document for the Firestore Send Email extension
      const emailDocument = {
        to: [submission.email],
        message: {
          subject: subject,
          html: `
            <!DOCTYPE html>
            <html>
            <head>
              <meta charset="utf-8">
              <title>Damia Technologies Response</title>
              <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: #1a1a1a; color: white; padding: 20px; text-align: center; }
                .content { padding: 20px; background: #f9f9f9; }
                .footer { background: #333; color: white; padding: 15px; text-align: center; font-size: 12px; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h1>Damia Technologies</h1>
                </div>
                <div class="content">
                  ${body.replace(/\n/g, '<br>')}
                </div>
                <div class="footer">
                  <p>Damia Technologies | 1205 Atlantic Ave, Brooklyn, NY 11216</p>
                  <p>Phone: +1 929 224 4099 | Email: contact@damiatech.com</p>
                </div>
              </div>
            </body>
            </html>
          `,
          text: body
        }
      };

      // Save email to Firestore - this will trigger the Firestore Send Email extension
      const mailRef = collection(this.firestore, 'mail');
      await addDoc(mailRef, emailDocument);

      this.snackBar.open('Email sent successfully!', 'Close', { duration: 3000 });
    } catch (error) {
      console.error('Error sending email:', error);
      this.snackBar.open('Error sending email. Please try again.', 'Close', { duration: 3000 });
    } finally {
      this.isGeneratingEmail.set(false);
    }
  }

  // Company management methods
  async addToCompanies(submission: ContactSubmission) {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      const companyData = {
        name: submission.organisation,
        contactPerson: submission.name,
        contactTitle: submission.title,
        email: submission.email,
        phone: submission.phone || null,
        addedAt: new Date(),
        source: 'contact_form',
        status: 'prospect'
      };

      const companiesRef = collection(this.firestore, 'companies');
      await addDoc(companiesRef, companyData);

      this.snackBar.open('Company added to database successfully!', 'Close', { duration: 3000 });
    } catch (error) {
      console.error('Error adding company:', error);
      this.snackBar.open('Error adding company. Please try again.', 'Close', { duration: 3000 });
    }
  }

  generateCompanyEmail(company: Company) {
    this.emailSubject.set(`Follow-up from Damia Technologies`);
    this.emailBody.set(`Dear ${company.contactPerson},\n\nI hope this message finds you well. I wanted to follow up on our previous conversation regarding IT services for ${company.name}.\n\nAt Damia Technologies, we specialize in providing comprehensive IT solutions that can help streamline your operations and enhance your business efficiency.\n\nWe would love to schedule a brief call to discuss how our services can benefit ${company.name} and answer any questions you may have.\n\nPlease let us know your availability for a 15-30 minute conversation this week.\n\nBest regards,\nThe Damia Technologies Team\n\n---\nDamia Technologies\n1205 Atlantic Ave, Brooklyn, NY 11216\nPhone: +1 929 224 4099\nEmail: contact@damiatech.com`);
    
    const companySubmission = {
      name: company.contactPerson,
      organisation: company.name,
      email: company.email
    };
    
    this.openEmailDialog(companySubmission, this.emailSubject(), this.emailBody());
  }

  async deleteCompany(company: Company) {
    if (!isPlatformBrowser(this.platformId)) return;
    if (confirm(`Are you sure you want to delete ${company.name} from the companies database?`)) {
      try {
        const docRef = doc(this.firestore, 'companies', company.id);
        await updateDoc(docRef, { status: 'deleted' });
        
        this.snackBar.open('Company deleted successfully!', 'Close', { duration: 3000 });
      } catch (error) {
        console.error('Error deleting company:', error);
        this.snackBar.open('Error deleting company. Please try again.', 'Close', { duration: 3000 });
      }
    }
  }

  // Dashboard card methods
  viewFormEntries() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.snackBar.open('Opening form entries view...', 'Close', { duration: 2000 });
    // Scroll to form entries table
    const element = document.querySelector('.table-card');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  async exportToCSV() {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      const csvContent = this.generateCSV();
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `form-entries-${new Date().toISOString().split('T')[0]}.csv`;
      link.click();
      window.URL.revokeObjectURL(url);
      
      this.snackBar.open('CSV exported successfully!', 'Close', { duration: 3000 });
    } catch (error) {
      console.error('Error exporting CSV:', error);
      this.snackBar.open('Error exporting CSV. Please try again.', 'Close', { duration: 3000 });
    }
  }

  private generateCSV(): string {
    const headers = ['Name', 'Title', 'Organization', 'Email', 'Phone', 'Message', 'Submitted At', 'Status'];
    const rows = this.dataSource.map(submission => [
      submission.name,
      submission.title,
      submission.organisation,
      submission.email,
      submission.phone || '',
      submission.message.replace(/"/g, '""'),
      submission.submittedAt.toISOString(),
      submission.status
    ]);
    
    const csvContent = [headers, ...rows]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');
    
    return csvContent;
  }

  viewContacts() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.snackBar.open('Opening contacts view...', 'Close', { duration: 2000 });
    // Scroll to companies table
    const element = document.querySelector('.companies-table');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  viewLeads() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.snackBar.open('Opening leads view...', 'Close', { duration: 2000 });
    // Filter companies by status
    this.snackBar.open('Leads view coming soon!', 'Close', { duration: 2000 });
  }

  viewMarketplaceQuotes() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.snackBar.open('Opening project scope requests...', 'Close', { duration: 2000 });
    const element = document.querySelector('.quotes-table');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  viewUsers() {
    this.snackBar.open('User management coming soon!', 'Close', { duration: 2000 });
  }

  manageRoles() {
    this.snackBar.open('Role management coming soon!', 'Close', { duration: 2000 });
  }

  manageAnnouncements() {
    this.snackBar.open('Content management coming soon!', 'Close', { duration: 2000 });
  }

  viewFAQs() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.snackBar.open('Opening FAQs...', 'Close', { duration: 2000 });
    // Navigate to FAQ page
    window.open('/faq', '_blank');
  }

  manageTemplates() {
    this.snackBar.open('Email templates coming soon!', 'Close', { duration: 2000 });
  }

  testEmails() {
    this.snackBar.open('Email testing coming soon!', 'Close', { duration: 2000 });
  }

  viewAnalytics() {
    this.snackBar.open('Analytics dashboard coming soon!', 'Close', { duration: 2000 });
  }

  viewReports() {
    this.snackBar.open('Report generation coming soon!', 'Close', { duration: 2000 });
  }

  viewLogs() {
    this.snackBar.open('System logs coming soon!', 'Close', { duration: 2000 });
  }

  viewErrors() {
    this.snackBar.open('Error monitoring coming soon!', 'Close', { duration: 2000 });
  }

  manageSettings() {
    this.snackBar.open('Settings panel coming soon!', 'Close', { duration: 2000 });
  }

  viewEnvironment() {
    this.snackBar.open('Environment info coming soon!', 'Close', { duration: 2000 });
  }

  viewFiles() {
    this.snackBar.open('File management coming soon!', 'Close', { duration: 2000 });
  }

  uploadFiles() {
    this.snackBar.open('File upload coming soon!', 'Close', { duration: 2000 });
  }

  viewAuditLog() {
    this.snackBar.open('Audit log coming soon!', 'Close', { duration: 2000 });
  }

  exportAuditLog() {
    this.snackBar.open('Audit log export coming soon!', 'Close', { duration: 2000 });
  }

  // Drag and drop functionality
  onCardDrop(event: CdkDragDrop<string[]>) {
    const currentOrder = this.cardOrder();
    moveItemInArray(currentOrder, event.previousIndex, event.currentIndex);
    this.cardOrder.set([...currentOrder]);
  }

  // Pagination methods
  onPageChange(event: any) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  // New card methods
  viewActiveUsers() {
    this.snackBar.open('Active users monitoring coming soon!', 'Close', { duration: 2000 });
  }

  manageCompanyInfo() {
    this.snackBar.open('Company information management coming soon!', 'Close', { duration: 2000 });
  }

  // Mock data methods for dashboard cards
  getEmailTemplates() {
    return [
      { name: 'Welcome Email', type: 'Automated', lastModified: new Date('2024-01-15'), active: true },
      { name: 'Follow-up Email', type: 'Manual', lastModified: new Date('2024-01-14'), active: true },
      { name: 'Thank You Email', type: 'Automated', lastModified: new Date('2024-01-13'), active: false },
      { name: 'Newsletter Template', type: 'Marketing', lastModified: new Date('2024-01-12'), active: true },
      { name: 'Password Reset', type: 'System', lastModified: new Date('2024-01-11'), active: true },
      { name: 'Invoice Reminder', type: 'Billing', lastModified: new Date('2024-01-10'), active: true }
    ];
  }

  getActiveUsers() {
    return [
      { name: 'John Smith', role: 'Admin', lastActive: new Date('2024-01-15T14:30:00'), online: true },
      { name: 'Sarah Johnson', role: 'Manager', lastActive: new Date('2024-01-15T13:45:00'), online: true },
      { name: 'Mike Wilson', role: 'User', lastActive: new Date('2024-01-15T12:20:00'), online: false },
      { name: 'Lisa Brown', role: 'Admin', lastActive: new Date('2024-01-15T11:15:00'), online: true },
      { name: 'David Lee', role: 'User', lastActive: new Date('2024-01-15T10:30:00'), online: false }
    ];
  }

  // Finance methods
  openFinancePage() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.snackBar.open('Opening Finance Dashboard...', 'Close', { duration: 2000 });
    // Navigate to finance page
    window.location.href = '/damtech/admin/finance';
  }

  openNewItemModal() {
    const dialogRef = this.dialog.open(NewItemDialogComponent, {
      width: '600px',
      data: {}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && result.save) {
        this.saveNewItem(result.item);
      }
    });
  }

  async saveNewItem(item: any) {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      const collectionName = this.getCollectionName(item.type);
      const itemData = {
        ...item,
        createdAt: new Date(),
        status: 'active'
      };

      const collectionRef = collection(this.firestore, collectionName);
      await addDoc(collectionRef, itemData);

      this.snackBar.open('Item saved successfully!', 'Close', { duration: 3000 });
    } catch (error) {
      console.error('Error saving item:', error);
      this.snackBar.open('Error saving item. Please try again.', 'Close', { duration: 3000 });
    }
  }

  private getCollectionName(type: string): string {
    const collectionMap: { [key: string]: string } = {
      'quote': 'quotes',
      'invoice': 'invoices',
      'inventory': 'inventory',
      'order': 'orders',
      'company_need': 'company_needs'
    };
    return collectionMap[type] || 'items';
  }

  // Error modal methods
  openErrorModal(title: string, type: string, timestamp: string) {
    const errorData = {
      title: title,
      type: type,
      timestamp: timestamp,
      description: this.getErrorDescription(title),
      stackTrace: this.getStackTrace(title)
    };
    this.selectedError.set(errorData);
  }

  closeErrorModal() {
    this.selectedError.set(null);
  }

  private getErrorDescription(title: string): string {
    const descriptions: { [key: string]: string } = {
      'Database Connection Failed': 'Unable to establish connection to the primary database server. This may be due to network issues, server overload, or configuration problems.',
      'Email Service Timeout': 'The email service provider did not respond within the expected timeframe. This could indicate service degradation or high load.',
      'API Rate Limit Exceeded': 'The application has exceeded the allowed number of API requests per minute. Consider implementing rate limiting or upgrading the API plan.'
    };
    return descriptions[title] || 'No description available.';
  }

  private getStackTrace(title: string): string {
    const stackTraces: { [key: string]: string } = {
      'Database Connection Failed': `Error: Connection timeout
    at DatabaseConnection.connect (database.js:45:12)
    at async DatabaseService.initialize (database.js:23:8)
    at async Server.start (server.js:15:3)`,
      'Email Service Timeout': `Error: Request timeout
    at EmailService.send (email.js:78:15)
    at async NotificationService.sendEmail (notification.js:34:9)
    at async ContactController.submit (contact.js:45:12)`,
      'API Rate Limit Exceeded': `Error: Rate limit exceeded
    at APIClient.request (api.js:123:8)
    at async AnalyticsService.fetchData (analytics.js:67:15)
    at async DashboardController.loadAnalytics (dashboard.js:89:12)`
    };
    return stackTraces[title] || 'No stack trace available.';
  }
}

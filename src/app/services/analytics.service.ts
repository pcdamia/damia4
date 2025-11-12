import { Injectable, signal } from '@angular/core';
import { analyticsConfig } from '../../environments/analytics.config';

export interface AnalyticsData {
  pageViews: number;
  sessions: number;
  users: number;
  bounceRate: number;
  avgSessionDuration: string;
  topPages: Array<{ page: string; views: number }>;
  trafficSources: Array<{ source: string; sessions: number }>;
}

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private gapi: any = null;
  private isLoaded = signal(false);
  private analyticsData = signal<AnalyticsData | null>(null);
  private isLoading = signal(false);

  constructor() {
    this.loadGoogleAnalytics();
  }

  private async loadGoogleAnalytics() {
    try {
      // Load Google Analytics API
      const script = document.createElement('script');
      script.src = 'https://apis.google.com/js/api.js';
      script.onload = () => {
        this.gapi = (window as any).gapi;
        this.initializeAnalytics();
      };
      document.head.appendChild(script);
    } catch (error) {
      console.error('Error loading Google Analytics:', error);
    }
  }

  private async initializeAnalytics() {
    try {
      await this.gapi.load('client:auth2', async () => {
        await this.gapi.client.init({
          apiKey: analyticsConfig.apiKey,
          clientId: analyticsConfig.clientId,
          discoveryDocs: ['https://analyticsdata.googleapis.com/$discovery/rest'],
          scope: 'https://www.googleapis.com/auth/analytics.readonly'
        });
        
        this.isLoaded.set(true);
        console.log('Google Analytics initialized');
      });
    } catch (error) {
      console.error('Error initializing Google Analytics:', error);
    }
  }

  async fetchAnalyticsData(propertyId: string = analyticsConfig.propertyId): Promise<AnalyticsData | null> {
    this.isLoading.set(true);

    try {
      // For now, always return mock data. Replace with real API calls when credentials are set up
      // When ready for real data, uncomment the check below and use fetchRealAnalyticsData()
      // if (!this.isLoaded() || !this.gapi) {
      //   console.warn('Google Analytics not loaded yet');
      //   return null;
      // }
      
      const mockData: AnalyticsData = {
        pageViews: Math.floor(Math.random() * 5000) + 1000,
        sessions: Math.floor(Math.random() * 2000) + 500,
        users: Math.floor(Math.random() * 1000) + 200,
        bounceRate: Math.floor(Math.random() * 30) + 40,
        avgSessionDuration: `${Math.floor(Math.random() * 3) + 1}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
        topPages: [
          { page: '/', views: Math.floor(Math.random() * 1000) + 500 },
          { page: '/services', views: Math.floor(Math.random() * 500) + 200 },
          { page: '/contact', views: Math.floor(Math.random() * 300) + 100 },
          { page: '/insights', views: Math.floor(Math.random() * 250) + 100 },
          { page: '/faq', views: Math.floor(Math.random() * 200) + 50 }
        ],
        trafficSources: [
          { source: 'Direct', sessions: Math.floor(Math.random() * 500) + 200 },
          { source: 'Google', sessions: Math.floor(Math.random() * 300) + 150 },
          { source: 'Social Media', sessions: Math.floor(Math.random() * 200) + 50 },
          { source: 'Referral', sessions: Math.floor(Math.random() * 150) + 30 }
        ]
      };

      // Simulate a brief loading delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      this.analyticsData.set(mockData);
      return mockData;
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      return null;
    } finally {
      this.isLoading.set(false);
    }
  }

  // Real Google Analytics API implementation (requires proper setup)
  private async fetchRealAnalyticsData(propertyId: string): Promise<AnalyticsData | null> {
    try {
      // For GA4, we need to use the property ID
      const response = await this.gapi.client.analyticsdata.properties.runReport({
        property: `properties/${propertyId}`, // Your GA4 property ID
        dateRanges: [
          {
            startDate: '7daysAgo',
            endDate: 'today'
          }
        ],
        metrics: [
          { name: 'screenPageViews' },
          { name: 'sessions' },
          { name: 'totalUsers' },
          { name: 'bounceRate' },
          { name: 'averageSessionDuration' }
        ],
        dimensions: [
          { name: 'pagePath' }
        ],
        orderBys: [
          {
            metric: { metricName: 'screenPageViews' },
            desc: true
          }
        ],
        limit: 10
      });

      const report = response.result;
      const metricValues = report.rows?.[0]?.metricValues || [];
      const dimensionValues = report.rows?.[0]?.dimensionValues || [];

      return {
        pageViews: parseInt(metricValues[0]?.value) || 0,
        sessions: parseInt(metricValues[1]?.value) || 0,
        users: parseInt(metricValues[2]?.value) || 0,
        bounceRate: parseFloat(metricValues[3]?.value) || 0,
        avgSessionDuration: this.formatDuration(parseInt(metricValues[4]?.value) || 0),
        topPages: report.rows?.slice(0, 5).map((row: any) => ({
          page: row.dimensionValues[0]?.value,
          views: parseInt(row.metricValues[0]?.value)
        })) || [],
        trafficSources: [] // Would need separate query for traffic sources
      };
    } catch (error) {
      console.error('Error fetching real analytics data:', error);
      return null;
    }
  }

  private formatDuration(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  // Getters
  getAnalyticsData() {
    return this.analyticsData.asReadonly();
  }

  getIsLoading() {
    return this.isLoading.asReadonly();
  }

  getIsLoaded() {
    return this.isLoaded.asReadonly();
  }
}

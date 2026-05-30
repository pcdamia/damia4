import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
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

declare global {
  interface Window {
    google: any;
    gapi: any;
  }
}

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private gapi: any = null;
  private tokenClient: any = null;
  private accessToken: string | null = null;
  private isLoaded = signal(false);
  private analyticsData = signal<AnalyticsData | null>(null);
  private isLoading = signal(false);
  private platformId = inject(PLATFORM_ID);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadGoogleAnalytics();
    }
  }

  private async loadGoogleAnalytics() {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      // Load Google Identity Services (GIS) script
      const gisScript = document.createElement('script');
      gisScript.src = 'https://accounts.google.com/gsi/client';
      gisScript.async = true;
      gisScript.defer = true;
      gisScript.onload = () => {
        this.initializeGoogleIdentityServices();
      };
      document.head.appendChild(gisScript);

      // Load Google API client library
      const apiScript = document.createElement('script');
      apiScript.src = 'https://apis.google.com/js/api.js';
      apiScript.onload = () => {
        this.gapi = window.gapi;
        this.initializeGapiClient();
      };
      document.head.appendChild(apiScript);
    } catch (error) {
      console.error('Error loading Google Analytics scripts:', error);
    }
  }

  private initializeGoogleIdentityServices() {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      if (!window.google) {
        console.error('Google Identity Services not loaded');
        return;
      }

      // Initialize the token client
      this.tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: analyticsConfig.clientId,
        scope: 'https://www.googleapis.com/auth/analytics.readonly',
        callback: (response: any) => {
          if (response.error) {
            console.error('Token error:', response.error);
            this.accessToken = null;
            return;
          }
          this.accessToken = response.access_token;
          console.log('✅ Access token obtained');
          this.isLoaded.set(true);
        },
      });

      console.log('✅ Google Identity Services initialized');
    } catch (error) {
      console.error('Error initializing Google Identity Services:', error);
    }
  }

  private async initializeGapiClient() {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      if (!this.gapi) {
        console.error('gapi is not available');
        return;
      }

      // Load the client library
      await this.gapi.load('client', async () => {
        try {
          // Initialize the client with API key and discovery docs
          await this.gapi.client.init({
            apiKey: analyticsConfig.apiKey,
            discoveryDocs: ['https://analyticsdata.googleapis.com/$discovery/rest'],
          });
          console.log('✅ Google API client initialized');
        } catch (error) {
          console.error('Error initializing gapi client:', error);
        }
      });
    } catch (error) {
      console.error('Error loading gapi client:', error);
    }
  }

  private async requestAccessToken(): Promise<boolean> {
    if (!isPlatformBrowser(this.platformId)) return false;
    return new Promise((resolve) => {
      if (this.accessToken) {
        resolve(true);
        return;
      }

      if (!this.tokenClient) {
        console.warn('Token client not initialized yet');
        resolve(false);
        return;
      }

      // Request access token
      this.tokenClient.callback = (response: any) => {
        if (response.error) {
          console.error('Token error:', response.error);
          if (response.error === 'popup_closed_by_user') {
            console.warn('User closed the authentication popup. Please try again.');
          } else if (response.error === 'popup_blocked') {
            console.error('Popup was blocked by browser. Please allow popups for this site and try again.');
          }
          this.accessToken = null;
          resolve(false);
          return;
        }
        this.accessToken = response.access_token;
        console.log('✅ Access token obtained');
        this.isLoaded.set(true);
        resolve(true);
      };

      try {
        // Try to request token - this will open a popup
        // If popup is blocked, the callback will be called with an error
        this.tokenClient.requestAccessToken({ prompt: 'consent' });
      } catch (error) {
        console.error('Error requesting access token:', error);
        resolve(false);
      }
    });
  }

  async fetchAnalyticsData(propertyId: string = analyticsConfig.propertyId, forceAuth: boolean = false): Promise<AnalyticsData | null> {
    if (!isPlatformBrowser(this.platformId)) return null;
    this.isLoading.set(true);

    try {
      // Wait for scripts to load (with timeout)
      let attempts = 0;
      const maxAttempts = 20; // Wait up to 10 seconds (20 * 500ms)
      
      while ((!this.tokenClient || !this.gapi) && attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 500));
        attempts++;
      }

      // Try to use real Google Analytics data if available
      if (this.tokenClient && this.gapi) {
        try {
          // Request access token if we don't have one or if forceAuth is true
          if (!this.accessToken || forceAuth) {
            const hasToken = await this.requestAccessToken();
            
            if (hasToken && this.accessToken) {
              // Set the access token for gapi client
              this.gapi.client.setToken({ access_token: this.accessToken });
              
              console.log('Fetching real Google Analytics data...');
              const realData = await this.fetchRealAnalyticsData(propertyId);
              if (realData) {
                console.log('✅ Successfully fetched real analytics data:', realData);
                this.analyticsData.set(realData);
                return realData;
              } else {
                console.warn('Real analytics data returned null');
              }
            } else {
              console.warn('Failed to obtain access token - user may have cancelled or popup was blocked');
              // Don't fall back to mock data if user cancelled - return null so UI shows prompt
              return null;
            }
          } else if (this.accessToken) {
            // We already have a token, use it
            this.gapi.client.setToken({ access_token: this.accessToken });
            console.log('Using existing token to fetch real Google Analytics data...');
            const realData = await this.fetchRealAnalyticsData(propertyId);
            if (realData) {
              console.log('✅ Successfully fetched real analytics data:', realData);
              this.analyticsData.set(realData);
              return realData;
            }
          }
        } catch (apiError) {
          console.warn('Failed to fetch real analytics data:', apiError);
          console.error('API Error details:', apiError);
          // Don't fall back to mock data on error - return null
          return null;
        }
      } else {
        console.warn('Google Analytics not ready. tokenClient:', !!this.tokenClient, 'gapi:', !!this.gapi);
        // Return null so UI shows authentication prompt
        return null;
      }
      
      // If we get here, return null to show authentication prompt
      return null;
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      return null;
    } finally {
      this.isLoading.set(false);
    }
  }

  // Real Google Analytics API implementation using GIS
  private async fetchRealAnalyticsData(propertyId: string): Promise<AnalyticsData | null> {
    if (!isPlatformBrowser(this.platformId)) return null;
    try {
      if (!this.accessToken) {
        console.error('No access token available');
        return null;
      }

      const baseUrl = 'https://analyticsdata.googleapis.com/v1beta';
      const property = `properties/${propertyId}`;

      // Fetch overall totals (no dimensions)
      const totalsResponse = await fetch(`${baseUrl}/${property}:runReport`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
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
          ]
        })
      });

      if (!totalsResponse.ok) {
        const error = await totalsResponse.json();
        console.error('Error fetching totals:', error);
        return null;
      }

      const totalsResult = await totalsResponse.json();

      // Fetch top pages
      const pagesResponse = await fetch(`${baseUrl}/${property}:runReport`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dateRanges: [
            {
              startDate: '7daysAgo',
              endDate: 'today'
            }
          ],
          metrics: [
            { name: 'screenPageViews' }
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
        })
      });

      if (!pagesResponse.ok) {
        const error = await pagesResponse.json();
        console.error('Error fetching pages:', error);
        return null;
      }

      const pagesResult = await pagesResponse.json();

      // Fetch traffic sources
      const trafficResponse = await fetch(`${baseUrl}/${property}:runReport`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          dateRanges: [
            {
              startDate: '7daysAgo',
              endDate: 'today'
            }
          ],
          metrics: [
            { name: 'sessions' }
          ],
          dimensions: [
            { name: 'sessionSource' }
          ],
          orderBys: [
            {
              metric: { metricName: 'sessions' },
              desc: true
            }
          ],
          limit: 10
        })
      });

      if (!trafficResponse.ok) {
        const error = await trafficResponse.json();
        console.error('Error fetching traffic sources:', error);
        return null;
      }

      const trafficResult = await trafficResponse.json();

      // Extract totals from the first row (GA4 returns totals in rows when no dimensions)
      const totalsRow = totalsResult.rows?.[0];
      const totalsMetrics = totalsRow?.metricValues || [];

      // Get top pages
      const topPages = pagesResult.rows?.slice(0, 5).map((row: any) => ({
        page: row.dimensionValues?.[0]?.value || '/',
        views: parseInt(row.metricValues?.[0]?.value || '0')
      })) || [];

      // Get traffic sources
      const trafficSources = trafficResult.rows?.map((row: any) => ({
        source: row.dimensionValues?.[0]?.value || 'Unknown',
        sessions: parseInt(row.metricValues?.[0]?.value || '0')
      })) || [];

      return {
        pageViews: parseInt(totalsMetrics[0]?.value || '0'),
        sessions: parseInt(totalsMetrics[1]?.value || '0'),
        users: parseInt(totalsMetrics[2]?.value || '0'),
        bounceRate: parseFloat(totalsMetrics[3]?.value || '0'),
        avgSessionDuration: this.formatDuration(parseFloat(totalsMetrics[4]?.value || '0')),
        topPages: topPages,
        trafficSources: trafficSources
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

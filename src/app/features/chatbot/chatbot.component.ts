import { Component, signal, OnInit, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';

interface ChatMessage {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

@Component({
  standalone: true,
  selector: 'app-chatbot',
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatCardModule,
    MatProgressSpinnerModule,
    FormsModule
  ],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.scss']
})
export class ChatbotComponent implements OnInit, OnDestroy {
  isOpen = signal(false);
  isLoading = signal(false);
  messages = signal<ChatMessage[]>([]);
  currentMessage = '';
  private platformId = inject(PLATFORM_ID);

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.addWelcomeMessage();
    }
  }

  ngOnDestroy() {
    // No cleanup needed for simple chatbot
  }

  private addWelcomeMessage() {
    const welcomeMessage: ChatMessage = {
      id: 'welcome',
      content: 'Hello! I\'m Damia Technologies\' AI assistant. I can help you with questions about our IT services, smart office solutions, network infrastructure, and more. How can I assist you today?',
      isUser: false,
      timestamp: new Date()
    };
    this.messages.set([welcomeMessage]);
  }

  private addSystemMessage(content: string) {
    const systemMessage: ChatMessage = {
      id: Date.now().toString(),
      content,
      isUser: false,
      timestamp: new Date()
    };
    this.messages.update(messages => [...messages, systemMessage]);
  }

  toggleChat() {
    this.isOpen.update(open => !open);
  }

  async sendMessage() {
    if (!this.currentMessage.trim() || this.isLoading()) {
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: this.currentMessage.trim(),
      isUser: true,
      timestamp: new Date()
    };

    this.messages.update(messages => [...messages, userMessage]);
    const userInput = this.currentMessage.trim().toLowerCase();
    this.currentMessage = '';
    this.isLoading.set(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const response = this.getIntelligentResponse(userInput);
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: response,
        isUser: false,
        timestamp: new Date()
      };
      this.messages.update(messages => [...messages, aiMessage]);
      this.isLoading.set(false);
    }, 1500);
  }

  private getIntelligentResponse(userInput: string): string {
    // Location-specific responses
    if (userInput.includes('manhattan') || userInput.includes('nyc') || userInput.includes('new york city') || userInput.includes('queens') || userInput.includes('bronx') || userInput.includes('staten island')) {
      return "🗽 **Yes, we service Manhattan and all NYC boroughs!**\n\nWe're Brooklyn-based but serve the entire NYC metropolitan area:\n• **Manhattan** - Financial district, Midtown, Upper East/West Side\n• **Brooklyn** - All neighborhoods including Downtown, Park Slope, Williamsburg\n• **Queens** - Long Island City, Astoria, Flushing\n• **Bronx** - All areas including Yankee Stadium vicinity\n• **Staten Island** - Full coverage\n\n**Service Areas:**\n• Same-day service available for urgent issues\n• Free consultations within NYC\n• E-Rate certified for NYC schools\n• Special rates for NYC businesses\n\n**Contact us:** +1 929 224 4099 or contact@damiatech.com";
    }
    
    // Service area questions
    if (userInput.includes('service') && (userInput.includes('area') || userInput.includes('location') || userInput.includes('where'))) {
      return "📍 **Service Coverage Area**\n\n**Primary Service Area:**\n• Brooklyn, NY (our home base)\n• Manhattan, NY\n• Queens, NY\n• Bronx, NY\n• Staten Island, NY\n\n**Extended Coverage:**\n• Long Island, NY\n• Westchester County, NY\n• Northern New Jersey\n\n**Special Services:**\n• E-Rate certified for NYC schools\n• Emergency on-site support\n• Remote support nationwide\n\n**Contact:** +1 929 224 4099 for service area confirmation";
    }
    
    // Pricing questions
    if (userInput.includes('price') || userInput.includes('cost') || userInput.includes('quote') || userInput.includes('budget') || userInput.includes('expensive') || userInput.includes('cheap')) {
      return "💰 **Transparent Pricing - No Hidden Fees**\n\n**Our Approach:**\n• Free initial consultation and assessment\n• Transparent, itemized quotes\n• Competitive rates for NYC market\n• Flexible payment options\n\n**Typical Service Costs:**\n• Network setup: $150-300/hour\n• Smart office installation: $200-500/hour\n• Emergency support: $250-400/hour\n• Remote support: $100-200/hour\n\n**Special Rates:**\n• Schools (E-Rate eligible): 20% discount\n• Non-profits: 15% discount\n• Long-term contracts: 10% discount\n\n**Get your free quote:** contact@damiatech.com or +1 929 224 4099";
    }
    
    // Smart office/home installations
    if (userInput.includes('smart') || userInput.includes('office') || userInput.includes('home') || userInput.includes('automation') || userInput.includes('lighting') || userInput.includes('security')) {
      return "🏠 **Smart Office & Home Solutions**\n\n**What we install:**\n• Smart lighting systems (Philips Hue, Lutron)\n• Climate control (Nest, Ecobee)\n• Security systems (Ring, ADT integration)\n• Smart locks and access control\n• Automated window treatments\n• Smart speakers and displays\n\n**Popular Packages:**\n• Basic smart home: $2,000-5,000\n• Advanced automation: $5,000-15,000\n• Commercial smart office: $10,000-50,000\n\n**Free consultation:** +1 929 224 4099";
    }
    
    // Network infrastructure
    if (userInput.includes('network') || userInput.includes('cable') || userInput.includes('infrastructure') || userInput.includes('wifi') || userInput.includes('internet') || userInput.includes('ethernet')) {
      return "🌐 **Network Infrastructure Services**\n\n**Our Network Services:**\n• Cat6/Cat6a cable installation\n• WiFi 6/6E access points\n• Network switches and routers\n• Firewall and security setup\n• Network monitoring and management\n• Fiber optic installations\n\n**Typical Projects:**\n• Small office (1-10 users): $1,500-5,000\n• Medium business (10-50 users): $5,000-15,000\n• Large enterprise (50+ users): $15,000+\n\n**E-Rate certified** for schools. Contact: +1 929 224 4099";
    }
    
    // Educational technology
    if (userInput.includes('school') || userInput.includes('education') || userInput.includes('erate') || userInput.includes('classroom') || userInput.includes('student') || userInput.includes('teacher')) {
      return "🎓 **Educational Technology Solutions**\n\n**E-Rate Certified Services:**\n• Computer lab setup and management\n• Interactive whiteboards and displays\n• Student device management (Chromebooks, iPads)\n• Network infrastructure for schools\n• Educational software integration\n• Teacher training and support\n\n**E-Rate Benefits:**\n• Up to 90% funding for eligible services\n• Free E-Rate application assistance\n• Compliant with federal requirements\n\n**Contact:** +1 929 224 4099 for E-Rate consultation";
    }
    
    // Software development
    if (userInput.includes('software') || userInput.includes('development') || userInput.includes('app') || userInput.includes('website') || userInput.includes('programming') || userInput.includes('coding')) {
      return "💻 **Custom Software Development**\n\n**Development Services:**\n• Custom web applications\n• Mobile apps (iOS/Android)\n• Business software integration\n• Database design and management\n• API development\n• Digital design and branding\n\n**Technologies:**\n• Frontend: React, Angular, Vue.js\n• Backend: Node.js, Python, PHP\n• Mobile: React Native, Flutter\n• Databases: MySQL, PostgreSQL, MongoDB\n\n**Get a development quote:** contact@damiatech.com";
    }
    
    // Contact information
    if (userInput.includes('contact') || userInput.includes('phone') || userInput.includes('email') || userInput.includes('address') || userInput.includes('hours') || userInput.includes('location')) {
      return "📞 **Contact Damia Technologies**\n\n**Get in Touch:**\n📧 **Email:** contact@damiatech.com\n📱 **Phone:** +1 929 224 4099\n📍 **Address:** 1205 Atlantic Ave 160299, Brooklyn, NY 11216\n\n**Business Hours:**\n• Monday-Friday: 9:00 AM - 6:00 PM\n• Saturday: 10:00 AM - 4:00 PM\n• Sunday: Emergency support only\n\n**Service Areas:** Brooklyn, Manhattan, Queens, Bronx, Staten Island\n\n**Emergency Support:** Available 24/7 for existing clients";
    }
    
    // Services overview
    if (userInput.includes('services') || userInput.includes('what') || userInput.includes('do') || userInput.includes('help') || userInput.includes('company')) {
      return "🚀 **Damia Technologies - Your IT Partner**\n\n**Core Offerings:**\n\n**🛠️ Audience Packs (Equip)**\n• Pre-configured bundles for Students, Employees, and Offices.\n• Includes hardware, networking, and setup.\n\n**🏠 Smart Installations**\n• Smart office/home automation\n• Security systems and Cloud NVR\n\n**🌐 Network Infrastructure**\n• Cable runs, WiFi 6, and switching\n\n**🎓 Educational Technology**\n• E-Rate certified services\n• Computer lab setup\n\n**Contact:** +1 929 224 4099 | contact@damiatech.com";
    }

    // Marketplace / Equip / Buy / Package
    if (userInput.includes('buy') || userInput.includes('package') || userInput.includes('bundle') || userInput.includes('equip') || userInput.includes('marketplace') || userInput.includes('hardware')) {
      return "📦 **Ready to equip your team?**\n\nWe offer curated **Audience Packs** designed to take the guesswork out of procurement:\n\n• **Student Packs:** Essentials, Classroom, and Campus tiers.\n• **Employee Packs:** Desk setups for new hires, management, and executives.\n• **Office Packs:** Infrastructure bundles for 10-50+ desk environments.\n\n**Key Advantage:** We secure steep discounts and offer creative multi-year financing to fit your fiscal budget.\n\n🔗 **[Browse the Solution Gallery](/marketplace)**";
    }
    
    // Default response
    return "🤖 **Damia Technologies AI Assistant**\n\nI'm here to help with your IT needs! I can assist with:\n\n• **Solution Packs (Equip)** - Pre-configured hardware bundles\n• **Service areas** (we cover all NYC boroughs)\n• **Pricing and quotes**\n• **Smart office/home installations**\n• **Educational technology (E-Rate certified)**\n\n**Quick Contact:**\n📞 +1 929 224 4099\n📧 contact@damiatech.com\n\nWhat specific IT service or package are you interested in?";
  }

  onKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  clearChat() {
    this.messages.set([]);
    this.addWelcomeMessage();
  }
}

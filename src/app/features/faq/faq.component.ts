import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

@Component({
  standalone: true,
  selector: 'app-faq',
  imports: [CommonModule, MatExpansionModule, MatIconModule],
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss']
})
export class FaqComponent {
  faqs: FAQItem[] = [
    // General Services
    {
      id: 'what-services',
      question: 'What IT services does Damia Technologies offer?',
      answer: 'We provide comprehensive IT solutions including smart office/home installations, network infrastructure, cable runs, educational technology (E-Rate certified), custom software development, digital design, and workspace administration. We specialize in affordable solutions for small businesses and schools.',
      category: 'General Services'
    },
    {
      id: 'smart-office',
      question: 'What is included in smart office installation?',
      answer: 'Our smart office installations include smart lighting systems, automated climate control, security cameras and access control, smart meeting room technology, automated office equipment, and integration with existing systems. We ensure everything works seamlessly together.',
      category: 'Smart Installations'
    },
    {
      id: 'network-infrastructure',
      question: 'Do you provide network infrastructure services?',
      answer: 'Yes! We offer complete network infrastructure services including professional cable runs, network design and architecture, WiFi optimization, network security setup, and ongoing monitoring. We\'re experienced with both small business and educational institution networks.',
      category: 'Network Infrastructure'
    },
    {
      id: 'erate-certified',
      question: 'What does E-Rate certification mean for schools?',
      answer: 'Our E-Rate certification means we can help schools access federal funding for educational technology. We assist with E-Rate applications, provide compliant IT solutions, and ensure schools get the most value from their technology investments.',
      category: 'Educational Technology'
    },
    {
      id: 'custom-software',
      question: 'Do you develop custom software applications?',
      answer: 'Absolutely! We create custom mobile and web applications, business software solutions, database management systems, and digital design services. Our development team works closely with clients to build solutions tailored to their specific needs.',
      category: 'Software Development'
    },
    {
      id: 'pricing',
      question: 'How do you price your services?',
      answer: 'We provide transparent, competitive pricing with no hidden fees. Pricing varies based on project scope and requirements. We offer free consultations and assessments, and provide detailed quotes before starting any work. Contact us for a personalized quote.',
      category: 'Pricing'
    },
    {
      id: 'service-area',
      question: 'What areas do you serve?',
      answer: 'We\'re Brooklyn-based and serve the greater New York City area, including Manhattan, Queens, Bronx, and surrounding regions. We can also provide remote support and consultation services for clients outside our immediate service area.',
      category: 'Service Area'
    },
    {
      id: 'response-time',
      question: 'How quickly can you respond to IT issues?',
      answer: 'We offer 24/7 support for critical issues and typically respond within 2-4 hours for urgent matters. For non-urgent requests, we respond within 24 hours. Our response times are part of our service level agreements with clients.',
      category: 'Support'
    },
    {
      id: 'small-business',
      question: 'Do you work with small businesses?',
      answer: 'Yes! We specialize in affordable IT solutions for small businesses. We understand budget constraints and provide cost-effective solutions that don\'t compromise on quality. Our services are designed to help small businesses compete with larger companies.',
      category: 'Small Business'
    },
    {
      id: 'school-setup',
      question: 'Can you help set up computer labs for schools?',
      answer: 'Absolutely! We have extensive experience setting up computer labs, digital classrooms, and educational technology environments. We handle everything from hardware installation to software configuration and teacher training.',
      category: 'Educational Technology'
    },
    {
      id: 'security-systems',
      question: 'Do you install security camera systems?',
      answer: 'Yes, we install and configure security camera systems for both businesses and homes. This includes camera placement, network setup, remote monitoring configuration, and integration with smart home/office systems.',
      category: 'Smart Installations'
    },
    {
      id: 'workspace-admin',
      question: 'What is workspace administration?',
      answer: 'Workspace administration includes managing Google Workspace or Microsoft 365 accounts, setting up user permissions, organizing file structures, managing licenses, and ensuring smooth collaboration tools for your team.',
      category: 'Workspace Administration'
    },
    {
      id: 'consultation',
      question: 'Do you offer free consultations?',
      answer: 'Yes! We provide free initial consultations to assess your IT needs and provide recommendations. This includes evaluating your current setup, identifying areas for improvement, and discussing potential solutions without any obligation.',
      category: 'Consultation'
    },
    {
      id: 'ongoing-support',
      question: 'Do you provide ongoing IT support?',
      answer: 'Yes, we offer ongoing IT support and maintenance services. This includes regular system monitoring, software updates, security patches, backup management, and helpdesk support for your team.',
      category: 'Support'
    },
    {
      id: 'cable-installation',
      question: 'Do you do cable runs and network wiring?',
      answer: 'Yes, we provide professional cable installation services including Ethernet runs, fiber optic installation, structured cabling, and network infrastructure wiring. We ensure proper cable management and future-proof installations.',
      category: 'Network Infrastructure'
    }
  ];

  categories = [
    'All',
    'General Services',
    'Smart Installations',
    'Network Infrastructure',
    'Educational Technology',
    'Software Development',
    'Pricing',
    'Service Area',
    'Support',
    'Small Business',
    'Workspace Administration',
    'Consultation'
  ];

  selectedCategory = 'All';

  get filteredFaqs(): FAQItem[] {
    if (this.selectedCategory === 'All') {
      return this.faqs;
    }
    return this.faqs.filter(faq => faq.category === this.selectedCategory);
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }
}

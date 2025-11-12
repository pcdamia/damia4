import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-automation-ai',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './automation-ai.component.html',
  styleUrls: ['./automation-ai.component.scss']
})
export class AutomationAIComponent {
  readonly content = {
    title: 'Automation & AI Agent Development',
    category: 'Automation',
    image: 'assets/msp/msp-automation-ai.png',
    icon: 'smart_toy',
    sections: [
      {
        title: 'Intelligent Automation Solutions',
        content: `Transform your business processes with custom automation solutions and AI agents. We develop intelligent systems that handle repetitive tasks, make data-driven decisions, and integrate seamlessly with your existing workflows to boost efficiency and reduce operational costs.`
      },
      {
        title: 'AI Agent Development',
        content: `Build custom AI agents tailored to your specific business needs. Our AI agents can handle customer service inquiries, automate data processing, manage workflows, and provide intelligent insights. From chatbots to complex decision-making systems, we create AI solutions that work for you.`
      },
      {
        title: 'Workflow Automation',
        content: `Streamline your business processes with automated workflows. We identify repetitive tasks and manual processes that can be automated, then design and implement solutions that save time, reduce errors, and free your team to focus on high-value work.`
      },
      {
        title: 'Integration & Custom Development',
        content: `Seamlessly integrate automation solutions with your existing systems. We develop custom automation tools that work with your CRM, ERP, databases, and other business applications, ensuring smooth data flow and process automation across your entire organization.`
      },
      {
        title: 'Continuous Improvement',
        content: `Our automation solutions evolve with your business. We monitor performance, gather feedback, and continuously refine AI agents and automated processes to ensure they remain effective and aligned with your changing business needs.`
      }
    ],
    features: [
      'Custom AI agent development',
      'Workflow automation',
      'Process optimization',
      'System integration',
      'Chatbot development',
      'Data processing automation',
      'Intelligent decision making',
      'Continuous monitoring and improvement'
    ]
  };
}


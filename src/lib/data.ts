import {
  Level1Badge,
  Level2Score,
  Level3Badge,
  Level4Badge,
} from "@/components/landing/icons";
import { ButtonProps } from "@/components/ui/button";

export const navLinks = [
  { href: '#levels', label: 'Products' },
  { href: '#registry', label: 'Registry' },
  { href: '#about', label: 'About' },
  { href: '#resources', label: 'Resources' },
];

export const trustLevels = [
  {
    level: 1,
    name: 'Trust Check Verified',
    tagline: 'Basic Security Verification',
    badge: Level1Badge,
    color: '#10B981',
    colorName: 'trust-level-1',
    includes: {
      title: 'Includes:',
      items: [
        'SSL/TLS validation',
        'Email authentication',
        'Security headers check',
        'Official trust badge',
        'Registry listing',
      ],
    },
    access: { title: 'Access', value: 'FREE' },
    time: { title: 'Time', value: 'One-time scan' },
    buttonLabel: 'Get Verified',
    buttonVariant: 'default' as ButtonProps['variant'],
  },
  {
    level: 2,
    name: 'Security Score (Beta)',
    tagline: 'Continuous Monitoring',
    badge: Level2Score,
    color: '#3B82F6',
    colorName: 'trust-level-2',
    includes: {
      title: 'Includes everything in Level 1, plus:',
      items: [
        'Weekly automated scans',
        'Trust score tracking',
        'AI security advisor (WhatsApp)',
        'Dark web monitoring',
        'Priority support',
      ],
    },
    access: { title: 'Founding Members', value: '₹749/mo' },
    time: { title: 'Regular', value: '₹999/mo' },
    buttonLabel: 'Secure Membership',
    buttonVariant: 'default' as ButtonProps['variant'],
  },
  {
    level: 3,
    name: 'Registered Trusted Business',
    tagline: 'Insurance & Banking Ready',
    badge: Level3Badge,
    color: '#F59E0B',
    colorName: 'trust-level-3',
    includes: {
      title: 'Includes everything in Level 2, plus:',
      items: [
        'Compliance verification',
        'Cyber insurance eligibility',
        'Bank SME directory listing',
        'B2B marketplace priority',
      ],
    },
    access: { title: 'Access', value: '₹1,499/mo' },
    time: { title: 'Requires', value: 'Level 2, Score 650+' },
    buttonLabel: 'Coming Q2 2026',
    buttonVariant: 'outline' as ButtonProps['variant'],
  },
  {
    level: 4,
    name: 'Trust Pass ID',
    tagline: 'Digital Transaction Passport',
    badge: Level4Badge,
    color: '#9333EA',
    colorName: 'trust-level-4',
    includes: {
      title: 'Vision:',
      items: [
        'API integration with GST/UPI',
        'Real-time verification',
        'Digital commerce standard',
        'Government partnership',
      ],
    },
    access: { title: 'Access', value: 'Usage-based pricing' },
    time: { title: 'Timeline', value: '2-3 year vision' },
    buttonLabel: 'Learn More',
    buttonVariant: 'outline' as ButtonProps['variant'],
  },
];

export const foundingMembers = [
  { name: 'Manufacturing Solutions Pvt Ltd', level: 2, score: 73, location: 'Bangalore', industry: 'Manufacturing', memberId: 'FM-001847' },
  { name: 'Tech Innovations India', level: 2, score: 81, location: 'Delhi', industry: 'Technology Services', memberId: 'FM-000923' },
  { name: 'Digital Marketing Agency', level: 2, score: 67, location: 'Mumbai', industry: 'Marketing', memberId: 'FM-002156' },
  { name: 'Global Exports Co.', level: 2, score: 78, location: 'Chennai', industry: 'Export', memberId: 'FM-001122' },
  { name: 'Pharma Healthcare Ltd.', level: 2, score: 85, location: 'Hyderabad', industry: 'Healthcare', memberId: 'FM-000456' },
  { name: 'Pune Software Labs', level: 2, score: 71, location: 'Pune', industry: 'Software', memberId: 'FM-003011' },
  { name: 'Jaipur Handlooms', level: 2, score: 65, location: 'Jaipur', industry: 'Textiles', memberId: 'FM-002589' },
  { name: 'Kolkata Logistics', level: 2, score: 76, location: 'Kolkata', industry: 'Logistics', memberId: 'FM-001549' },
  { name: 'Ahmedabad Chemicals', level: 2, score: 88, location: 'Ahmedabad', industry: 'Chemicals', memberId: 'FM-000789' },
  { name: 'Creative Design Studio', level: 2, score: 69, location: 'Goa', industry: 'Design', memberId: 'FM-003201' },
];


export const faqData = [
  {
    question: "What makes FERMOR different from security tools?",
    answer: "FERMOR isn't a security tool—it's trust infrastructure. Like CIBIL for credit or Aadhaar for identity, we're building a national registry where businesses prove digital trustworthiness through standardized verification."
  },
  {
    question: "Is Level 1 really free forever?",
    answer: "Yes, completely free. Level 1 gives you one-time verification, an official badge, certificate, and registry listing at no cost. You only pay if you want continuous monitoring (Level 2)."
  },
  {
    question: "What is a Founding Member?",
    answer: "The first 1,000 businesses to join get Founding Member status with ₹749/month pricing locked for lifetime (₹250 off regular price), plus exclusive badge designation."
  },
  {
    question: "How is my Trust Score calculated?",
    answer: "We scan 30 security checkpoints across 5 categories (SSL/TLS, email authentication, security headers, vulnerabilities, dark web exposure). Transparent methodology totaling 800 points. Full documentation available."
  },
  {
    question: "Can I display the badge on my website?",
    answer: "Yes! Every verified business gets embed code, downloadable badge files (PNG/SVG), and a QR-verifiable certificate to display anywhere—website, email, proposals, social media."
  },
  {
    question: "When do Level 3 and Level 4 launch?",
    answer: "Level 3 (Registered Trusted Business) launches Q2 2026 with insurance and banking partnerships. Level 4 (Trust Pass ID) is our 2-3 year vision requiring regulatory collaboration."
  },
  {
    question: "Is FERMOR government-affiliated?",
    answer: "FERMOR operates independently following government standards (ISO 27001, NIST, CERT-In). We're building private infrastructure with the goal of ecosystem-wide adoption and potential government partnership in the future."
  },
  {
    question: "What data do you collect?",
    answer: "We only scan publicly available security configurations (SSL status, DNS records, email authentication). We never access internal systems or sensitive data. Full privacy policy available."
  }
];

export const pricingPlans = [
    {
      level: 'LEVEL 1',
      title: 'Free Forever',
      price: '₹0',
      period: '',
      description: 'Perfect for: Basic verification',
      features: [
        'One-time verification',
        'Official trust badge',
        'Digital certificate',
        'Registry listing',
        'Member ID'
      ],
      buttonLabel: 'Get Verified',
      buttonVariant: 'outline' as ButtonProps['variant'],
      emphasized: false
    },
    {
      level: 'LEVEL 2 BETA',
      title: 'Founding Member',
      price: '₹749',
      period: '/month',
      description: 'Save ₹250/month forever',
      features: [
        'Everything in Level 1',
        'Weekly automated scans',
        'Trust score tracking',
        'AI security advisor',
        'Dark web monitoring',
        'Priority support',
        'Founding Member badge',
      ],
      buttonLabel: 'Secure Membership',
      buttonVariant: 'default' as ButtonProps['variant'],
      emphasized: true,
      note: 'Only 847 spots remaining'
    },
    {
      level: 'LEVEL 2 REGULAR',
      title: 'After 1,000 Members',
      price: '₹999',
      period: '/month',
      description: 'Available after Founding Member slots fill',
      features: [
        'Everything in Level 1',
        'Weekly automated scans',
        'Trust score tracking',
        'AI security advisor',
        'Dark web monitoring',
        'Priority support'
      ],
      buttonLabel: 'Join Waitlist',
      buttonVariant: 'outline' as ButtonProps['variant'],
      emphasized: false
    }
  ];

  export const footerLinks = [
    {
      title: 'Product',
      links: [
        { label: 'Level 1: Trust Check', href: '#' },
        { label: 'Level 2: Security Score', href: '#' },
        { label: 'Level 3: Registered Business', href: '#' },
        { label: 'Level 4: Trust Pass ID', href: '#' },
        { label: 'Founding Members', href: '#' },
        { label: 'Trust Score Methodology', href: '#' },
        { label: 'API Documentation', href: '#' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About FERMOR', href: '#' },
        { label: 'Our Vision', href: '#' },
        { label: 'The Trust Movement', href: '#' },
        { label: 'Partner With Us', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Media Kit', href: '#' },
        { label: 'Blog', href: '#' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { label: 'Documentation', href: '#' },
        { label: 'Help Center', href: '#' },
        { label: 'Case Studies', href: '#' },
        { label: 'Developer Portal', href: '#' },
        { label: 'Status Page', href: '#' },
        { label: 'Security', href: '#' },
        { label: 'Compliance', href: '#' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '#' },
        { label: 'Terms of Service', href: '#' },
        { label: 'Refund Policy', href: '#' },
        { label: 'Contact Us', href: '#' },
        { label: 'Report Issue', href: '#' }
      ]
    }
  ];

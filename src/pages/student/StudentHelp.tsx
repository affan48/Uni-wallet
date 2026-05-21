import { ArrowLeft, MessageCircle, Phone, Mail, ChevronRight, FileQuestion, CreditCard, ShoppingBag, Wallet2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How do I top up my wallet?',
    answer: 'Go to Wallet & Payments from your profile, select the amount, choose a payment method (JazzCash, Easypaisa, Card, or Bank Transfer), and complete the payment.',
  },
  {
    question: 'What is Micro-Credit?',
    answer: 'Micro-Credit allows you to order food even when your wallet balance is low. You can repay within 7 days with no interest. Your credit limit increases as you complete more orders.',
  },
  {
    question: 'How do I track my order?',
    answer: 'Go to the Orders tab from the bottom navigation. You can see real-time status updates for all your orders including when it\'s being prepared and ready for pickup.',
  },
  {
    question: 'Can I cancel an order?',
    answer: 'You can cancel an order within 2 minutes of placing it if the kitchen hasn\'t started preparing it yet. After that, cancellation is not possible.',
  },
  {
    question: 'How do refunds work?',
    answer: 'Refunds are processed within 24-48 hours and credited back to your wallet. You\'ll receive a notification once the refund is processed.',
  },
];

const helpCategories = [
  { icon: ShoppingBag, label: 'Orders & Delivery', color: 'bg-primary/10 text-primary' },
  { icon: Wallet2, label: 'Payments & Wallet', color: 'bg-success/10 text-success' },
  { icon: CreditCard, label: 'Micro-Credit', color: 'bg-gold/10 text-gold' },
  { icon: FileQuestion, label: 'General Questions', color: 'bg-secondary text-foreground' },
];

const StudentHelp = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-24 px-4 pt-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/student/profile">
          <Button variant="ghost" size="icon" className="rounded-xl">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="font-display font-extrabold text-2xl text-foreground">Help & Support</h1>
          <p className="text-muted-foreground text-sm">How can we help you?</p>
        </div>
      </div>

      {/* Search */}
      <Input
        placeholder="Search for help..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="h-14 rounded-2xl bg-secondary border-0 text-base"
      />

      {/* Help Categories */}
      <div>
        <h2 className="font-display font-bold text-foreground mb-3">Browse by Topic</h2>
        <div className="grid grid-cols-2 gap-3">
          {helpCategories.map((category) => (
            <button
              key={category.label}
              className="premium-card rounded-2xl p-4 flex flex-col items-center gap-3 hover:scale-[1.02] transition-transform"
            >
              <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center`}>
                <category.icon className="w-6 h-6" />
              </div>
              <span className="font-semibold text-foreground text-sm text-center">{category.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div>
        <h2 className="font-display font-bold text-foreground mb-3">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="premium-card rounded-2xl overflow-hidden">
          {filteredFaqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-border">
              <AccordionTrigger className="px-4 py-4 hover:no-underline hover:bg-secondary/50 text-left">
                <span className="font-semibold text-foreground text-sm">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 text-muted-foreground text-sm">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        {filteredFaqs.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No results found for "{searchQuery}"</p>
          </div>
        )}
      </div>

      {/* Contact Options */}
      <div>
        <h2 className="font-display font-bold text-foreground mb-3">Still need help?</h2>
        <div className="space-y-3">
          <a
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noopener noreferrer"
            className="premium-card rounded-2xl p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-success/10 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Chat on WhatsApp</p>
                <p className="text-xs text-muted-foreground">Usually replies within minutes</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </a>
          <a
            href="tel:+923001234567"
            className="premium-card rounded-2xl p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Call Support</p>
                <p className="text-xs text-muted-foreground">Mon-Fri, 9AM-6PM</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </a>
          <a
            href="mailto:support@campusbites.pk"
            className="premium-card rounded-2xl p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Email Us</p>
                <p className="text-xs text-muted-foreground">support@campusbites.pk</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default StudentHelp;

import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQSection = () => {
  const faqs = [
    {
      question: 'What is the application process?',
      answer: 'Our application process is simple and straightforward. You can apply online through our website, submit required documents, and schedule an interview with our admissions team.',
    },
    {
      question: 'What are the admission requirements?',
      answer: 'Admission requirements vary by program level. Generally, we require academic transcripts, letters of recommendation, and a personal statement. Specific requirements are listed for each program.',
    },
    {
      question: 'Do you offer financial aid?',
      answer: 'Yes, we offer various financial aid options including scholarships, grants, and payment plans. Our financial aid office works with families to make education affordable.',
    },
    {
      question: 'What is the student-to-teacher ratio?',
      answer: 'We maintain small class sizes with an average student-to-teacher ratio of 15:1, ensuring personalized attention and quality education for every student.',
    },
    {
      question: 'Are there extracurricular activities?',
      answer: 'Absolutely! We offer a wide range of extracurricular activities including sports, arts, music, drama, debate clubs, and various academic competitions.',
    },
    {
      question: 'How do you ensure student safety?',
      answer: 'Student safety is our top priority. We have comprehensive security measures, trained staff, emergency protocols, and a safe, nurturing environment for all students.',
    },
  ];

  return (
    <section className="section-padding bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold text-lg mb-4">FAQ</p>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg">
              Find answers to common questions about our school, programs, and admissions process.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card rounded-lg border-0 shadow-soft px-6"
              >
                <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary transition-colors py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
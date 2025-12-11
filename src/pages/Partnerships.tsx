
import React, { useState } from 'react';
import { ChevronDown, PieChart, FileText, TrendingUp, BarChart3, MessageCircle, Shield, Users, FileCheck, Calendar, CircleCheckBig, Download, ArrowRight } from 'lucide-react';

const Partnerships: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const fundingTypes = [
    {
      icon: <PieChart className="w-6 h-6 text-amber-600" />,
      title: "Equity Partnership",
      description: "Share project ownership and profits",
      bestFor: "Large-scale projects, long-term partnerships"
    },
    {
      icon: <FileText className="w-6 h-6 text-amber-600" />,
      title: "Debt Funding",
      description: "Fixed-return secured lending",
      bestFor: "Working capital/construction finance"
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-amber-600" />,
      title: "Hybrid Models",
      description: "Combination of equity and debt",
      bestFor: "Flexible arrangements, staged funding"
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-amber-600" />,
      title: "Revenue/Profit Share",
      description: "Performance-linked returns",
      bestFor: "Pre-launch projects, debt confidence"
    }
  ];


  const eligibilityCriteria = [
    { text: "RERA registered project (mandatory)", checked: true },
    { text: "Clear land title", checked: true },
    { text: "Required approvals in place or in progress", checked: true },
    { text: "Viable project financials", checked: true },
    { text: "Transparent disclosures", checked: true },
    { text: "Experienced developer/builder", checked: true }
  ];

  const benefits = [
    { icon: <Users className="w-5 h-5 text-amber-600" />, text: "Access to vetted investor pool" },
    { icon: <Shield className="w-5 h-5 text-amber-600" />, text: "Professional due diligence support" },
    { icon: <FileCheck className="w-5 h-5 text-amber-600" />, text: "Legal and documentation assistance" },
    { icon: <Shield className="w-5 h-5 text-amber-600" />, text: "Confidential project listing" },
    { icon: <MessageCircle className="w-5 h-5 text-amber-600" />, text: "RM support throughout the process" },
    { icon: <TrendingUp className="w-5 h-5 text-amber-600" />, text: "Flexible partnership structures" }
  ];

  const steps = [
    { num: 1, text: "Submit detailed application" },
    { num: 2, text: "Documentation (3-5 days)" },
    { num: 3, text: "Project listing fee to matched investors" },
    { num: 4, text: "Investor interest and meetings" },
    { num: 5, text: "Term sheet negotiation" },
    { num: 6, text: "Partnership execution" }
  ];

  const faqs = [
    { question: "What documents do I need?", answer: "You'll need RERA registration, land title documents, project approvals, financial projections, and company registration details." },
    { question: "How long does approval take?", answer: "Initial review takes 3-5 business days. Complete approval process typically takes 2-3 weeks depending on documentation completeness." },
    { question: "What are the platform fees?", answer: "We charge a listing fee and success fee structure. Contact us for detailed pricing based on your project size." },
    { question: "How is confidentiality maintained?", answer: "All project information is shared only with verified investors under NDA. Your sensitive data is encrypted and access-controlled." }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Main Content */}
      <main className='ml-[250px]'>
        {/* Hero Section */}
        <section className="py-20 px-4 md:px-8 lg:px-12">
          <div className="max-w-[1440px] mx-auto w-full">

            <h1
              className="font-[Onest] font-bold text-[32px] lg:text-[36px] leading-[48px] lg:leading-[60px] text-center text-gray-900 mb-3"
            >
              List Your Project for Funding
            </h1>

            <p className="text-center font-[Onest] text-[15px] leading-[24px] text-gray-600">
              Connect with verified HNI/UHNI investors for your real estate project
            </p>
          </div>
        </section>

        {/* Funding Types */}
        <section className="py-16 px-4 md:px-8 lg:px-12">
          <div className="max-w-[1440px] mx-auto w-full">
            <h2 className="font-onest font-semibold text-[24px] lg:text-[28px] text-center mb-10">
              Funding Types Available
            </h2>

            {/* Responsive grid: 1col mobile, 2col small, 3col at lg (>=1024px), keep 3 columns at 1440px specifically */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 2xl:grid-cols-4 gap-6">
              {fundingTypes.map((type, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-[16px] border-[2px] border-gray-200 w-full min-h-[221px] p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="mb-4">{type.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{type.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{type.description}</p>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs text-amber-600 font-medium mb-1">Best for:</p>
                    <p className="text-xs text-gray-500">{type.bestFor}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
       

        {/* Eligibility Criteria */}
        <section className="py-16 px-4 md:px-8 lg:px-12">
          <div className="max-w-[1440px] mx-auto w-full">
            <div className="rounded-2xl shadow-sm p-6 lg:p-10 bg-[linear-gradient(180deg,#FFF9E6_0%,#FFFEF9_100%)] border-[2px] border-[#E8C4684D]">
              <h2 className="text-[24px] lg:text-[28px] font-bold mb-8">Eligibility Criteria</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5">
                {eligibilityCriteria.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CircleCheckBig className="text-green-600" size={22} />
                    <span className="text-base text-gray-900">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why List Section */}
        <section className="py-16 px-4 md:px-8 lg:px-12">
         <div className="max-w-[1440px] mx-auto w-full">
            <h2 className="text-[24px] lg:text-[27px] font-bold text-center mb-10">Why List on Our Platform?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-2 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-8 h-8 rounded-[6px] bg-amber-100 flex items-center justify-center flex-shrink-0">
                    {benefit.icon}
                  </div>
                  <span className="text-sm text-gray-700 pt-1">{benefit.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="relative py-16 px-4 md:px-8 lg:px-12">
          <div className="max-w-[1440px] mx-auto w-full">
            <div className="bg-white rounded-2xl border-[2px] border-[#E5E5E5] shadow-sm p-8 lg:p-10 font-onest">
              <h2 className="text-[24px] lg:text-[27px] font-bold text-center mb-16">How It Works</h2>
              <div className="relative">
                <div className="absolute top-8 left-0 right-0 h-[1.5px] bg-gray-200 hidden lg:block" style={{zIndex: 0}}></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 relative" style={{zIndex: 1}}>
                  {steps.map((step, idx) => (
                    <div key={idx} className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 rounded-full bg-[#C69A31] text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-md">
                        {step.num}
                      </div>
                      <p className="text-[12px] text-gray-700 leading-relaxed">{step.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Important Notice */}
        <section className="py-12 px-4 md:px-8 lg:px-12">
          <div className="max-w-[1440px] mx-auto w-full">
            <div className="bg-[#E3F2FD] border-l-[3px] border-[#1976D2] p-6 rounded-[6px]">
              <div className="flex gap-3">
                <div className="flex-shrink-0">
                  <Shield className="text-[#1976D2]" size={22}/>
                </div>
                <div>
                  <h3 className="text-[13px] font-semibold text-[#000A35] mb-2">Important Notice</h3>
                  <p className="text-sm text-[#656565]">
                    Projects must meet minimum viability criteria. Our team reviews each application thoroughly to ensure quality and protect investor interests. This selective approach helps maintain platform credibility and increases your chances of successful funding.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4 md:px-8 lg:px-12">
          <div className="max-w-[1440px] mx-auto w-full">
            <h2 className="font-onest font-semibold text-[24px] lg:text-[28px] text-center mb-10">Frequently Asked Questions</h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-medium text-[#000A35]">{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform flex-shrink-0 ml-2 ${openFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === idx && (
                    <div className="px-4 pb-4 text-sm text-gray-600 border-t border-gray-100 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <button className="text-[#C69A31] hover:text-amber-700 font-medium text-[14px] inline-flex items-center gap-1">
                View all FAQs
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 md:px-8 lg:px-12">
          <div className="max-w-[1440px] mx-auto w-full">
            <div className="bg-[#1a2541] rounded-2xl p-12 lg:p-14 text-center">
              <h2 className="text-[28px] lg:text-[32px] font-bold text-white mb-4">Ready to Get Funded?</h2>
              <p className="text-gray-300 mb-10 max-w-2xl mx-auto text-[16px]">
                Join leading developers who have successfully raised funding through our platform
              </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <button className="bg-[#b8934a] hover:bg-[#a0803d] text-white px-10 py-4 rounded-xl font-medium inline-flex items-center gap-2 transition-colors text-[12px] shadow-lg  h-[42px]">
                  Start Application
                  <ArrowRight  className="w-5 h-5" />
                </button>
                <button className="bg-transparent border-2 border-[#3a4a6b] hover:border-[#4a5a7b] text-white px-5 py-4 rounded-xl font-medium inline-flex items-center gap-2 transition-colors text-[12px] w-[184.828125px] h-[45px]">
                  <Download  className="w-5 h-5" />
                  Download Info Pack
                </button>
                <button className="bg-transparent border-2 border-[#3a4a6b] hover:border-[#4a5a7b] text-white px-5 py-4 rounded-xl font-medium inline-flex items-center gap-2 transition-colors text-[12px] w-[199.46484375px] h-[45px]">
                  <Calendar className="w-5 h-5" />
                  Schedule Consultation
                </button>
              </div>
              <p className="text-gray-400 text-[10.5px] underline">
                Already applied? <a href="#" className="text-gray-400 hover:text-gray-200">Check application status</a>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Partnerships;

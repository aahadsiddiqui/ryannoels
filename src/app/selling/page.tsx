'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FiHome, FiSearch, FiDollarSign, FiCheck, FiKey } from 'react-icons/fi'
import DotExpandButton from '@/components/DotExpandButton'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { DrawCircleText } from '@/components/DrawCircleText'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
}

const steps = [
  {
    icon: FiSearch,
    title: "Property Assessment",
    description: "We'll evaluate your property's market value and selling potential with a comprehensive analysis.",
    details: [
      "Professional property valuation",
      "Market analysis and pricing strategy",
      "Property condition assessment",
      "Competitive market positioning"
    ]
  },
  {
    icon: FiDollarSign,
    title: "Marketing Strategy",
    description: "Develop a comprehensive marketing plan to showcase your property to the right buyers.",
    details: [
      "Professional photography and staging",
      "Digital marketing campaigns",
      "Open house coordination",
      "Targeted buyer outreach"
    ]
  },
  {
    icon: FiCheck,
    title: "Offer Management",
    description: "We'll handle all offers, negotiations, and ensure you get the best possible deal.",
    details: [
      "Offer presentation and analysis",
      "Negotiation expertise",
      "Contract review and guidance",
      "Counter-offer strategy"
    ]
  },
  {
    icon: FiKey,
    title: "Closing & Transition",
    description: "Support through closing and help with your transition to your next property.",
    details: [
      "Closing process coordination",
      "Final walkthrough assistance",
      "Documentation management",
      "Post-sale support"
    ]
  }
]

export default function SellingPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-16">
        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/selling.jpg"
              alt="Luxury real estate selling"
              fill
              className="object-cover"
              priority
              quality={100}
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
          <motion.div 
            className="relative z-10 text-center text-white max-w-4xl mx-auto px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Sell Your Property for Maximum Value</h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8">
              Let us help you achieve the best possible price for your property
            </p>
            <DotExpandButton 
              text="Get Your Free Valuation" 
              href="/contact"
              className="bg-white text-blue-600 hover:bg-gray-100"
            />
          </motion.div>
        </section>

        {/* Introduction */}
        <motion.section 
          className="py-20 px-4"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <DrawCircleText />
          <div className="max-w-4xl mx-auto text-center">
            <motion.p 
              className="text-lg text-gray-700 leading-relaxed mb-16"
              variants={fadeInUp}
            >
              Whether you're selling your first home or a luxury property, our expert team 
              will maximize your property's value and ensure a smooth selling process. We combine 
              market expertise with strategic marketing to help you achieve the best possible outcome.
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <motion.div
                className="flex flex-col items-center p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow"
                variants={fadeInUp}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                  <span className="text-2xl text-blue-600">1</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Expert Valuation</h3>
                <p className="text-gray-600 text-center">Accurate market pricing to maximize your return</p>
              </motion.div>

              <motion.div
                className="flex flex-col items-center p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow"
                variants={fadeInUp}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                  <span className="text-2xl text-blue-600">2</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Strategic Marketing</h3>
                <p className="text-gray-600 text-center">Comprehensive marketing to reach qualified buyers</p>
              </motion.div>

              <motion.div
                className="flex flex-col items-center p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow"
                variants={fadeInUp}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                  <span className="text-2xl text-blue-600">3</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Negotiation Excellence</h3>
                <p className="text-gray-600 text-center">Expert negotiation to secure the best deal</p>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Selling Process Steps */}
        <motion.section 
          className="py-20 px-4 bg-blue-50/50"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="max-w-6xl mx-auto">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900"
              variants={fadeInUp}
            >
              Your Path to a Successful Sale
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow cursor-pointer group"
                  variants={fadeInUp}
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <step.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-900">{step.title}</h3>
                  <p className="text-gray-600 mb-6">{step.description}</p>
                  <ul className="space-y-3">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start text-gray-700">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 mt-2" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Call to Action */}
        <section className="bg-[#4169E1] py-32">
          <div className="max-w-6xl mx-auto text-center px-4 flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Sell Your Property?
            </h2>
            <p className="text-xl text-white/90 mb-12 max-w-3xl">
              Let's get started with a free property valuation and market analysis today.
            </p>
            <DotExpandButton 
              text="Get Your Free Valuation" 
              href="/contact"
              className="bg-white text-[#4169E1] hover:bg-gray-100 shadow-lg text-lg px-8 py-3 rounded-full"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
} 
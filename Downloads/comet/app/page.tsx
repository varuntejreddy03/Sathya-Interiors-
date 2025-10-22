'use client'

import { useEffect, useState } from 'react'
import { Zap, Globe, Brain, Shield, ExternalLink, Laptop, CheckCircle, Download, Star, Users, Award } from 'lucide-react'

export default function Home() {
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)

  useEffect(() => {
    const checkDevice = () => {
      const userAgent = navigator.userAgent.toLowerCase()
      const screenWidth = window.innerWidth
      
      const isMobileDevice = /android|webos|iphone|ipod|blackberry|iemobile|opera mini/.test(userAgent) || screenWidth < 768
      const isTabletDevice = /ipad/.test(userAgent) || (screenWidth >= 768 && screenWidth < 1024)
      
      setIsMobile(isMobileDevice)
      setIsTablet(isTabletDevice)
    }
    
    checkDevice()
    window.addEventListener('resize', checkDevice)
    return () => window.removeEventListener('resize', checkDevice)
  }, [])

  if (isMobile || isTablet) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 flex items-center justify-center p-6">
        <div className="text-center max-w-lg bg-gray-800/60 backdrop-blur-xl rounded-3xl p-8 border border-gray-600/50 shadow-2xl">
          {/* Friendly laptop vs mobile illustration */}
          <div className="relative mb-8">
            <div className="flex justify-center items-center gap-4 mb-4">
              <Laptop className="w-16 h-16 text-blue-400 animate-bounce" />
              <span className="text-2xl">vs</span>
              <div className="w-10 h-16 bg-gray-600 rounded-lg flex items-center justify-center">
                <div className="w-6 h-10 bg-gray-700 rounded-sm"></div>
              </div>
            </div>
            <div className="bg-blue-500 text-white text-xs px-3 py-1 rounded-full font-bold inline-block">
              💻 LAPTOP EXPERIENCE
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-4 leading-tight">
            💻 Heads up! Laptop Required
          </h1>
          
          <p className="text-lg text-gray-300 mb-6">
            Perplexity Pro setup works only on laptops/desktops. Please open this page there for the best experience.
          </p>
          
          <div className="bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-blue-500/50 rounded-xl p-6 mb-6">
            <h3 className="text-white font-semibold mb-3">🎆 Why Laptop Only?</h3>
            <div className="space-y-2 text-left text-sm">
              <div className="flex items-center gap-3 text-gray-300">
                <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span>Better performance on larger screens</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span>Full feature access requires desktop browser</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span>Student verification works best on computers</span>
              </div>
            </div>
          </div>
          
          <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-xl p-4">
            <p className="text-yellow-200 font-medium text-sm">
              💡 Bookmark this page and open it on your laptop to claim your free Perplexity Pro month!
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header Section */}
      <div className="bg-gray-950 py-6">
        <div className="max-w-5xl mx-auto px-8">
          <h1 className="text-center text-xl md:text-2xl font-bold">
            <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
              🎓 Unlock the Smart Comet Browser for College Students!
            </span>
          </h1>
        </div>
      </div>

      {/* Video + Instructions Section - Side by Side */}
      <div className="bg-gradient-to-br from-purple-900/30 via-blue-900/30 to-indigo-900/30 py-8">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              📹 Watch & Follow Along
            </h2>
            <p className="text-xl text-gray-300">Video guide with step-by-step instructions</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Video Section */}
            <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/30 shadow-2xl">
              <div className="aspect-video bg-black rounded-xl overflow-hidden mb-4">
                <video 
                  controls 
                  className="w-full h-full object-cover"
                  poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 675'%3E%3Crect width='1200' height='675' fill='%23111827'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%236B7280' font-size='24' font-family='system-ui'%3EComet Browser Setup Guide%3C/text%3E%3C/svg%3E"
                >
                  <source src="/guide-video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              
              <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/50 rounded-xl p-4">
                <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                  💻 Desktop/Laptop Only
                </h3>
                <p className="text-cyan-100 text-sm">
                  Setup requires desktop browser - mobile not supported
                </p>
              </div>
            </div>
            
            {/* Instructions Section */}
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-400/50 rounded-2xl p-6 mb-6">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  🚀 Quick Start Guide
                </h3>
                <a
                  href="https://pplx.ai/varuntejre70919"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mb-4 w-full justify-center"
                >
                  🎯 START FREE TRIAL
                  <ExternalLink className="w-5 h-5" />
                </a>
                <p className="text-emerald-100 text-sm text-center">
                  ⚡ Click above to begin your free access!
                </p>
              </div>
              
              {/* Step List */}
              <div className="space-y-3">
                {[
                  { step: "Open Chrome Browser", icon: Globe, color: "from-blue-500 to-cyan-500" },
                  { step: "Click 'Start Free Trial' Button", icon: ExternalLink, color: "from-purple-500 to-pink-500" },
                  { step: "Click 'Claim' Your Access", icon: Award, color: "from-yellow-500 to-orange-500" },
                  { step: "Enter Your Email Address", icon: Brain, color: "from-green-500 to-emerald-500" },
                  { step: "Download Comet Browser", icon: Download, color: "from-indigo-500 to-purple-500" },
                  { step: "Launch → Import → Start", icon: Zap, color: "from-red-500 to-pink-500" },
                  { step: "Login with Same Email", icon: CheckCircle, color: "from-teal-500 to-cyan-500" },
                  { step: "Make 2 Searches to Activate", icon: Star, color: "from-amber-500 to-yellow-500" }
                ].map((item, index) => (
                  <div key={index} className="group flex items-center gap-4 p-4 bg-gradient-to-r from-gray-800/60 to-gray-700/60 backdrop-blur-sm rounded-xl border border-gray-600/50 hover:border-gray-500/70 transition-all duration-300 hover:scale-102">
                    <div className={`w-10 h-10 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center font-bold text-sm text-white shadow-lg`}>
                      {index + 1}
                    </div>
                    <item.icon className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
                    <span className="text-gray-200 group-hover:text-white transition-colors font-medium">{item.step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Social Proof */}
      <div className="bg-gray-900/50 py-16">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-12">
            <p className="text-green-400 font-semibold mb-2">📊 Used by 1,000+ students for coding and research</p>
            <h2 className="text-3xl font-bold">
              🎉 Join Students Getting Better Grades
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Sarah M.", school: "MIT", quote: "Saved me 20+ hours per week on research!" },
              { name: "Alex K.", school: "Stanford", quote: "Got straight A's this semester!" },
              { name: "Maya P.", school: "Harvard", quote: "Everything is so much faster now!" }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition-colors">
                <div className="flex text-yellow-400 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-300 mb-4 italic text-sm">"{testimonial.quote}"</p>
                <div className="text-sm">
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-gray-400">{testimonial.school}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* Features Section */}
      <div className="bg-gradient-to-b from-gray-900 to-gray-950 py-20">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Why Comet + Perplexity?
            </h2>
            <p className="text-xl text-gray-400">
              The perfect study combo used by 10,000+ students
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: "Blazing Fast",
                description: "3x faster research with AI optimization"
              },
              {
                icon: Globe,
                title: "Real-Time Answers",
                description: "Live web data from millions of sources"
              },
              {
                icon: Brain,
                title: "All Subjects",
                description: "Perfect for coding, essays, and research"
              },
              {
                icon: Shield,
                title: "Zero Distractions",
                description: "Ad-free, clean interface for deep focus"
              }
            ].map((feature, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20 h-full">
                  <feature.icon className="w-12 h-12 text-blue-400 mb-4 group-hover:text-blue-300 transition-colors" />
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-100 transition-colors">{feature.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Tertiary CTA */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-500/30 rounded-2xl p-8 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-4 text-white">
                🎯 Ready to Study Smarter?
              </h3>
              <a
                href="https://pplx.ai/varuntejre70919"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 text-white font-bold px-10 py-4 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Get Started
                <ExternalLink className="w-5 h-5" />
              </a>
              <p className="text-sm text-gray-400 mt-4">
                ⚡ Direct link to Perplexity
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Sticky CTA Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://pplx.ai/varuntejre70919"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            console.log('CTA Button Clicked - Sticky');
            if (typeof gtag !== 'undefined') {
              gtag('event', 'click', {
                event_category: 'CTA',
                event_label: 'Sticky Button',
                value: 1
              });
            }
          }}
          className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white font-bold px-8 py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl animate-bounce border-2 border-red-400"
        >
          🎯 START FREE
          <ExternalLink className="w-5 h-5" />
        </a>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <p className="text-sm text-gray-500">
            © 2025 Student Resource Site — unofficial guide to Perplexity AI | All rights belong to Perplexity.ai
          </p>
        </div>
      </footer>
    </div>
  )
}
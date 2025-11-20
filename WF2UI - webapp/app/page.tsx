"use client";

import Image from "next/image";
import Authentication from "./_components/Authentication";
import { Button } from "@/components/ui/button";
import ProfileAvatar from "./_components/ProfileAvatar";
import { useAuthContext } from "./provider";
import Link from "next/link";
import { ArrowRight, Code2 } from "lucide-react";

export default function Home() {
  const user = useAuthContext();
  const features = [
    {
      icon: (
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <rect width="10" height="14" x="3" y="8" rx="2" />
          </svg>
        </div>
      ),
      title: "25+ Templates",
      description: "Responsive, mobile-first UI templates for rapid development and prototyping.",
      highlight: "Templates"
    },
    {
      icon: (
        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="3" />
          </svg>
        </div>
      ),
      title: "Fully Customizable",
      description: "Easily extend and customize every component to match your brand and design system.",
      highlight: "Customizable"
    },
    {
      icon: (
        <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          </svg>
        </div>
      ),
      title: "Free to Use",
      description: "Open-source components with comprehensive documentation and community support.",
      highlight: "Free"
    },
    {
      icon: (
        <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z" />
          </svg>
        </div>
      ),
      title: "24/7 Support",
      description: "Get instant help from our dedicated support team and active community.",
      highlight: "Support"
    }
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-neutral-900">
      {/* Header */}
      {/* <header className="w-full border-b border-gray-200 dark:border-neutral-700 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Image src="/logo.svg" alt="Logo" width={40} height={40} className="w-10 h-10" />
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Wireframe2Code</h1>
          </div>
          <div>
            {!user?.user?.email ? (
              <Authentication>
                <Button variant="ghost" className="text-sm font-medium">Get Started</Button>
              </Authentication>
            ) : (
              <ProfileAvatar />
            )}
          </div>
        </div>
      </header> */}

      <header className="sticky top-0 z-50 w-full border-b border-gray-200/50 dark:border-gray-700/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-900 animate-pulse"></div>
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                WF2UI
              </h1>
              <span className="text-xs text-gray-500 dark:text-gray-400 -mt-1">AI Builder</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Pricing
            </a>
            <a href="#docs" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Docs
            </a>
          </nav>

          {/* Auth Section */}
          <div className="flex items-center gap-4">
            {!user?.user?.email ? (
              <div className="flex items-center gap-3">
                <Authentication>
                <Button variant="ghost" className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400">
                  Sign In
                </Button>
                </Authentication>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/dashboard">
                <Button
                  variant="outline"
                  className="text-sm font-medium"
                >
                  Dashboard
                </Button>
                </Link>
                <ProfileAvatar />
              </div>
            )}
            </div>
       </div>
      </div>    
      </header>

      {/* Hero Section */}
      {/* <section className="relative overflow-hidden pt-24 pb-16 bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 border border-gray-200 rounded-full text-sm text-gray-600 dark:border-neutral-700 dark:text-neutral-300">
            Free Trial - Join Now
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white">
            Convert Wireframes <br />
            <span className="bg-gradient-to-tl from-blue-600 to-violet-600 bg-clip-text text-transparent">
              Into Functional Code
            </span>
          </h2>
          <p className="mt-6 text-lg text-gray-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Boost productivity by instantly turning your design sketches into fully responsive UI code powered by AI.
          </p>
          <div className="mt-8">
            {user?.user?.email ? (
              <Link href="/dashboard">
                <Button className="bg-gradient-to-tl from-blue-600 to-violet-600 text-white shadow-md hover:from-violet-600 hover:to-blue-600">
                  Go to Dashboard
                  <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </Button>
              </Link>
            ) : (
              <Authentication>
                <Button className="bg-gradient-to-tl from-blue-600 to-violet-600 text-white shadow-md">
                  Get Started
                </Button>
              </Authentication>
            )}
          </div>
        </div>
        <div className="mt-12 max-w-4xl mx-auto px-4">
          <Image
            src="/Wireframetocode.png"
            alt="Wireframe preview"
            width={800}
            height={400}
            className="w-full object-contain rounded-lg shadow-lg"
          />
        </div>
      </section> */}

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-10 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-pink-600/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-indigo-400/10 to-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 shadow-lg animate-fade-in">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            Free Trial Available
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>

          {/* Main headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 animate-fade-in">
            Transform
            <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Wireframes to Code
            </span>
            <span className="block text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-700 dark:text-gray-300">
              Instantly
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto mb-12 leading-relaxed animate-fade-in">
            Turn your design sketches and wireframes into production-ready, 
            responsive code with our AI-powered platform. 
            <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
              No coding experience required.
            </span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in">
            {user?.user?.email ? (
                 <Link href="/dashboard">
              <Button 
                className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Go to Dashboard
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button></Link>
            ) : (
              <>
               <Authentication>
                <Button 
                  className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Start Creating
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                </Authentication>
                <Button 
                  variant="outline"
                  className="group bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-2 border-gray-300 dark:border-gray-600 hover:border-purple-400 dark:hover:border-purple-500 font-semibold py-4 px-8 rounded-xl transition-all duration-300"
                >
                  Watch Demo
                  <div className="ml-2 w-5 h-5 border-2 border-current rounded-full flex items-center justify-center">
                    <div className="w-0 h-0 border-l-[6px] border-l-current border-y-[4px] border-y-transparent ml-0.5"></div>
                  </div>
                </Button>
              </>
            )}
          </div>

          {/* Preview Image Container */}
          <div className="relative max-w-5xl mx-auto animate-fade-in">
            <div className="relative bg-white/10 dark:bg-gray-800/10 backdrop-blur-sm rounded-2xl p-4 shadow-2xl border border-white/20 dark:border-gray-700/20">
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-xl p-8 min-h-[400px] flex items-center justify-center">
                {/* Placeholder for wireframe image */}
                <div className="w-full max-w-4xl">
                  <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 mb-4">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                      <div className="h-8 bg-blue-200 dark:bg-blue-800 rounded w-24"></div>
                    </div>
                  </div>
                  <div className="text-center text-gray-500 dark:text-gray-400 text-sm mb-4">
                    <ArrowRight className="w-6 h-6 mx-auto mb-2 animate-pulse" />
                    AI Processing
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-6 border-2 border-blue-200 dark:border-blue-700">
                    <div className="text-xs text-gray-600 dark:text-gray-400 font-mono mb-2">React Component</div>
                    <div className="text-sm text-gray-800 dark:text-gray-200 space-y-1">
                      <div>&lt;div className="header"&gt;</div>
                      <div className="ml-4">&lt;h1&gt;Welcome&lt;/h1&gt;</div>
                      <div className="ml-4">&lt;Button&gt;Get Started&lt;/Button&gt;</div>
                      <div>&lt;/div&gt;</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="absolute -top-2 -right-6 w-6 h-6 bg-purple-500 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-4 left-1/4 w-4 h-4 bg-indigo-500 rounded-full animate-ping"></div>
          </div>
        </div>
      </div>
    </section>

      {/* Features Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900/20">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-400/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-400/10 rounded-full blur-2xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            Why Choose Us
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Everything You Need
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              To Build Amazing UIs
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Powerful tools and resources designed to accelerate your development workflow
          </p>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="group relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:border-blue-300 dark:hover:border-blue-600 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative">
                {/* Icon */}
                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                  {feature.description}
                </p>

                {/* Learn more link */}
                <div className="flex items-center text-blue-600 dark:text-blue-400 text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  Learn more
                  <ArrowRight className="ml-1 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Floating number indicator */}
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 text-white text-sm font-bold rounded-full flex items-center justify-center shadow-lg">
                {idx + 1}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Ready to transform your workflow?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform inline" />
            </button>
            <button className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium px-6 py-3 transition-colors">
              View Documentation
            </button>
          </div>
        </div>
      </div>
    </section>
    </main>
  );
}

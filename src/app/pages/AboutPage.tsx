import { Target, Eye, Code, Users, Globe, Award } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function AboutPage() {
  const values = [
    {
      icon: Code,
      title: "Quality Engineering",
      description:
        "We build software with meticulous attention to detail, following industry best practices and modern development standards.",
    },
    {
      icon: Users,
      title: "Client-Focused",
      description:
        "Our clients' success is our success. We work collaboratively to understand and exceed expectations.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description:
        "Serving businesses and individuals worldwide with solutions that work across borders and cultures.",
    },
    {
      icon: Award,
      title: "Excellence Driven",
      description:
        "We strive for excellence in everything we do, from initial concept to final deployment and support.",
    },
  ];

  const whatWeBuild = [
    "Mobile applications for iOS and Android platforms",
    "Web applications and progressive web apps",
    "Business automation and productivity tools",
    "AI-powered intelligent applications",
    "Enterprise software solutions",
    "Cloud-based SaaS platforms",
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-[#F9FAFB] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111827] mb-6">
              About Us
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
              SOFTWARE AND MEDIA SERVICES LTD is a professional software
              development company committed to creating innovative, secure, and
              scalable solutions for the modern world.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-6">
                Who We Are
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                Based in England and Wales, SOFTWARE AND MEDIA SERVICES LTD is a
                global software development company specializing in mobile
                applications, web platforms, and enterprise software solutions.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                Our team combines technical expertise with creative problem-solving
                to deliver products that not only meet requirements but exceed
                expectations. We work with businesses of all sizes, from startups
                to established enterprises, providing tailored solutions that drive
                growth and innovation.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                With a commitment to quality, security, and user experience, we've
                built a reputation for delivering reliable software that stands the
                test of time.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1719400471588-575b23e27bd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BlciUyMGNvZGluZyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzA5NjA0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Software development workspace"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="py-16 lg:py-24 bg-[#F9FAFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 lg:p-12 rounded-2xl shadow-sm">
              <div className="w-16 h-16 bg-[#1E3A8A]/10 rounded-xl flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-[#1E3A8A]" />
              </div>
              <h2 className="text-3xl font-bold text-[#111827] mb-4">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To create secure, scalable, and user-friendly software solutions
                that empower businesses and individuals worldwide. We are dedicated
                to delivering excellence through innovative technology, transparent
                practices, and unwavering commitment to our clients' success.
              </p>
            </div>

            <div className="bg-white p-8 lg:p-12 rounded-2xl shadow-sm">
              <div className="w-16 h-16 bg-[#10B981]/10 rounded-xl flex items-center justify-center mb-6">
                <Eye className="h-8 w-8 text-[#10B981]" />
              </div>
              <h2 className="text-3xl font-bold text-[#111827] mb-4">
                Our Vision
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To be a trusted global leader in software development, recognized
                for our technical excellence, ethical practices, and transformative
                solutions. We envision a future where technology serves humanity
                with integrity, privacy, and reliability at its core.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="w-16 h-16 bg-[#1E3A8A]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-[#1E3A8A]" />
                </div>
                <h3 className="text-xl font-semibold text-[#111827] mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Build */}
      <section className="py-16 lg:py-24 bg-[#F9FAFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-4">
                What We Build
              </h2>
              <p className="text-lg text-gray-600">
                Comprehensive software solutions across multiple platforms and
                technologies
              </p>
            </div>

            <div className="bg-white p-8 lg:p-12 rounded-2xl shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {whatWeBuild.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-[#10B981] rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Details */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto bg-[#F9FAFB] p-8 lg:p-12 rounded-2xl">
            <h2 className="text-3xl font-bold text-[#111827] mb-8 text-center">
              Company Information
            </h2>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center border-b border-gray-200 pb-4">
                <span className="font-semibold text-[#111827] sm:w-1/3 mb-1 sm:mb-0">
                  Company Name
                </span>
                <span className="text-gray-600 sm:w-2/3">
                  SOFTWARE AND MEDIA SERVICES LTD
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center border-b border-gray-200 pb-4">
                <span className="font-semibold text-[#111827] sm:w-1/3 mb-1 sm:mb-0">
                  Jurisdiction
                </span>
                <span className="text-gray-600 sm:w-2/3">England and Wales</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center border-b border-gray-200 pb-4">
                <span className="font-semibold text-[#111827] sm:w-1/3 mb-1 sm:mb-0">
                  Industry
                </span>
                <span className="text-gray-600 sm:w-2/3">
                  Software Development & Technology Services
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center">
                <span className="font-semibold text-[#111827] sm:w-1/3 mb-1 sm:mb-0">
                  Focus
                </span>
                <span className="text-gray-600 sm:w-2/3">
                  Mobile Apps, Web Platforms, Enterprise Solutions
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

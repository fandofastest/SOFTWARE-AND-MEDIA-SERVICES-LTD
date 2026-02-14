import { Link } from "react-router";
import {
  Smartphone,
  Code,
  Brain,
  Briefcase,
  Shield,
  Lock,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Homepage() {
  const services = [
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description:
        "Native and cross-platform mobile applications built with the latest technologies for iOS and Android.",
    },
    {
      icon: Code,
      title: "Software Engineering",
      description:
        "Custom software solutions designed and engineered to meet your specific business requirements.",
    },
    {
      icon: Brain,
      title: "AI-powered Solutions",
      description:
        "Intelligent applications leveraging machine learning and artificial intelligence to drive innovation.",
    },
    {
      icon: Briefcase,
      title: "Business Software Tools",
      description:
        "Productivity tools and business applications that streamline operations and boost efficiency.",
    },
  ];

  const trustFeatures = [
    {
      icon: Shield,
      title: "Privacy First",
      description:
        "We prioritize your privacy with strict data protection policies and transparent practices.",
    },
    {
      icon: Lock,
      title: "Secure by Design",
      description:
        "Enterprise-grade security built into every layer of our applications and infrastructure.",
    },
    {
      icon: CheckCircle,
      title: "Reliable & Scalable",
      description:
        "Robust architecture designed to scale with your needs and maintain 99.9% uptime.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-white to-[#F9FAFB] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111827] leading-tight mb-6">
                Building Modern Software Solutions
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
                We create secure, scalable, and user-friendly applications for
                businesses and individuals worldwide.
              </p>
              <Link
                to="/products"
                className="inline-flex items-center px-8 py-4 bg-[#1E3A8A] text-white font-medium rounded-lg hover:bg-[#1E3A8A]/90 transition-colors"
              >
                View Our Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1770777843445-2a1621b1201d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtd29yayUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcxMDgwMTYzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Modern software development team"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-6">
              About Our Company
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              SOFTWARE AND MEDIA SERVICES LTD is a global software development
              company specializing in creating innovative solutions for modern
              businesses. Based in England and Wales, we serve clients worldwide
              with cutting-edge technology and professional expertise.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our team of experienced developers and engineers is committed to
              delivering high-quality applications that meet the highest standards
              of security, performance, and user experience.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center mt-8 text-[#1E3A8A] font-medium hover:text-[#1E3A8A]/80 transition-colors"
            >
              Learn more about us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 lg:py-24 bg-[#F9FAFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive software development services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-[#1E3A8A]/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-[#1E3A8A]" />
                </div>
                <h3 className="text-xl font-semibold text-[#111827] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Innovative applications designed to solve real-world problems
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-video bg-gradient-to-br from-[#1E3A8A] to-[#10B981] flex items-center justify-center">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1762341119237-98df67c9c3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcxMDgwMTY0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Mobile app development"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-[#1E3A8A] rounded-xl flex items-center justify-center mr-4">
                    <Smartphone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#111827]">
                      Mobile Application
                    </h3>
                    <p className="text-sm text-gray-500">iOS & Android</p>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Our flagship mobile application provides users with a seamless
                  experience across all devices, featuring cutting-edge technology
                  and intuitive design.
                </p>
                <Link
                  to="/products"
                  className="inline-flex items-center text-[#1E3A8A] font-medium hover:text-[#1E3A8A]/80 transition-colors"
                >
                  View all products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 lg:py-24 bg-[#F9FAFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-4">
              Built on Trust
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Your security and privacy are our top priorities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trustFeatures.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="w-16 h-16 bg-[#10B981]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-[#10B981]" />
                </div>
                <h3 className="text-xl font-semibold text-[#111827] mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/privacy-policy"
              className="inline-flex items-center text-[#1E3A8A] font-medium hover:text-[#1E3A8A]/80 transition-colors"
            >
              Read our Privacy Policy
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-[#1E3A8A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your project and discover how we can help
            bring your vision to life.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-4 bg-[#10B981] text-white font-medium rounded-lg hover:bg-[#10B981]/90 transition-colors"
          >
            Contact Us
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

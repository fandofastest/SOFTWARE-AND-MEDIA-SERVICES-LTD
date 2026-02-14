import { Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the data to a backend
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-[#F9FAFB] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111827] mb-6">
              Contact Us
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
              Have a question or want to discuss a project? We'd love to hear from
              you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="bg-white border border-gray-200 rounded-2xl p-8 lg:p-10 shadow-sm">
                <h2 className="text-3xl font-bold text-[#111827] mb-6">
                  Send us a Message
                </h2>

                {submitted ? (
                  <div className="bg-[#10B981]/10 border border-[#10B981] text-[#10B981] px-6 py-4 rounded-lg mb-6">
                    <p className="font-medium">
                      Thank you for your message! We'll get back to you soon.
                    </p>
                  </div>
                ) : null}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-[#111827] mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent transition-colors"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[#111827] mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[#111827] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent transition-colors resize-none"
                      placeholder="Tell us about your project or inquiry..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1E3A8A] text-white px-8 py-4 rounded-lg font-medium hover:bg-[#1E3A8A]/90 transition-colors flex items-center justify-center"
                  >
                    <Send className="h-5 w-5 mr-2" />
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            {/* Company Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-[#111827] mb-6">
                  Company Information
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  SOFTWARE AND MEDIA SERVICES LTD is registered in England and
                  Wales. We serve clients globally, providing professional software
                  development services across multiple platforms and technologies.
                </p>
              </div>

              <div className="space-y-6">
                <div className="bg-[#F9FAFB] p-6 rounded-xl">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-[#1E3A8A]/10 rounded-lg flex items-center justify-center flex-shrink-0 mr-4">
                      <MapPin className="h-6 w-6 text-[#1E3A8A]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#111827] mb-2">
                        Location
                      </h3>
                      <p className="text-gray-600">
                        SOFTWARE AND MEDIA SERVICES LTD
                        <br />
                        England and Wales
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F9FAFB] p-6 rounded-xl">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-[#10B981]/10 rounded-lg flex items-center justify-center flex-shrink-0 mr-4">
                      <Mail className="h-6 w-6 text-[#10B981]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#111827] mb-2">
                        Email Support
                      </h3>
                      <p className="text-gray-600">
                        For general inquiries and support, please use the contact
                        form. We typically respond within 24-48 hours.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#1E3A8A] to-[#10B981] p-8 rounded-2xl text-white">
                <h3 className="text-2xl font-bold mb-4">Business Hours</h3>
                <div className="space-y-2 text-white/90">
                  <p>Monday - Friday: 9:00 AM - 6:00 PM GMT</p>
                  <p>Saturday - Sunday: Closed</p>
                </div>
                <p className="mt-4 text-sm text-white/80">
                  * Email support available 24/7 with responses during business
                  hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-[#F9FAFB]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Quick answers to common questions
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-semibold text-[#111827] mb-2">
                What types of projects do you work on?
              </h3>
              <p className="text-gray-600">
                We specialize in mobile applications, web platforms, enterprise
                software, and AI-powered solutions. We work with businesses of all
                sizes on custom development projects.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-semibold text-[#111827] mb-2">
                How long does a typical project take?
              </h3>
              <p className="text-gray-600">
                Project timelines vary depending on complexity and requirements.
                Simple applications may take 2-3 months, while complex enterprise
                solutions can take 6-12 months or more.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-semibold text-[#111827] mb-2">
                Do you provide ongoing support?
              </h3>
              <p className="text-gray-600">
                Yes, we offer comprehensive support and maintenance services for
                all our products. This includes bug fixes, updates, and feature
                enhancements.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-semibold text-[#111827] mb-2">
                Where are you located?
              </h3>
              <p className="text-gray-600">
                SOFTWARE AND MEDIA SERVICES LTD is registered in England and
                Wales. We work with clients globally and can accommodate different
                time zones.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

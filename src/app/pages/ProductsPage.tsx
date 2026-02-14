import {
  Smartphone,
  Calendar,
  Calculator,
  MessageSquare,
  Package,
  Zap,
} from "lucide-react";

export function ProductsPage() {
  const products = [
    {
      icon: Smartphone,
      name: "Mobile Suite Pro",
      category: "Mobile Application",
      platforms: "iOS & Android",
      description:
        "A comprehensive mobile application designed for productivity and efficiency. Features include task management, collaboration tools, and real-time synchronization across devices.",
      features: [
        "Cross-platform compatibility",
        "Offline functionality",
        "Real-time synchronization",
        "Secure data encryption",
      ],
      color: "bg-[#1E3A8A]",
    },
    {
      icon: Calendar,
      name: "Schedule Master",
      category: "Productivity Tool",
      platforms: "Web & Mobile",
      description:
        "Advanced scheduling and calendar management application that helps individuals and teams organize their time effectively with smart notifications and integrations.",
      features: [
        "Smart scheduling algorithms",
        "Team collaboration",
        "Calendar integrations",
        "Customizable reminders",
      ],
      color: "bg-[#10B981]",
    },
    {
      icon: Calculator,
      name: "Business Calculator Pro",
      category: "Business Tool",
      platforms: "Web Application",
      description:
        "Professional-grade business calculation and financial planning tool designed for entrepreneurs, accountants, and business professionals.",
      features: [
        "Advanced calculations",
        "Financial modeling",
        "Export capabilities",
        "Custom formulas",
      ],
      color: "bg-[#6366F1]",
    },
    {
      icon: MessageSquare,
      name: "Connect Chat",
      category: "Communication",
      platforms: "iOS, Android & Web",
      description:
        "Secure messaging and communication platform for teams and organizations with end-to-end encryption and advanced collaboration features.",
      features: [
        "End-to-end encryption",
        "Group messaging",
        "File sharing",
        "Video conferencing",
      ],
      color: "bg-[#EC4899]",
    },
    {
      icon: Package,
      name: "Project Hub",
      category: "Project Management",
      platforms: "Web Application",
      description:
        "Complete project management solution for teams of all sizes, featuring task tracking, resource management, and progress visualization.",
      features: [
        "Task management",
        "Resource allocation",
        "Progress tracking",
        "Team collaboration",
      ],
      color: "bg-[#F59E0B]",
    },
    {
      icon: Zap,
      name: "AI Assistant",
      category: "AI-Powered Tool",
      platforms: "Web & Mobile",
      description:
        "Intelligent AI-powered assistant that helps automate workflows, provide insights, and enhance productivity through machine learning algorithms.",
      features: [
        "Natural language processing",
        "Workflow automation",
        "Smart recommendations",
        "Learning capabilities",
      ],
      color: "bg-[#8B5CF6]",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-[#F9FAFB] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111827] mb-6">
              Our Products
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
              Innovative software solutions designed to solve real-world problems
              and enhance productivity for businesses and individuals.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.name}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                {/* App Icon Header */}
                <div className={`${product.color} p-8 relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12" />
                  <div className="relative">
                    <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-4">
                      <product.icon className="h-10 w-10 text-[#111827]" />
                    </div>
                    <div className="text-white/90 text-sm font-medium">
                      {product.category}
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-[#111827] mb-2">
                    {product.name}
                  </h3>
                  <div className="text-sm text-gray-500 mb-4">
                    {product.platforms}
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2">
                    <div className="text-sm font-semibold text-[#111827] mb-3">
                      Key Features:
                    </div>
                    {product.features.map((feature, index) => (
                      <div key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-5 h-5 bg-[#10B981] rounded-full flex items-center justify-center mr-2 mt-0.5">
                          <svg
                            className="w-3 h-3 text-white"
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
                        <p className="text-sm text-gray-600">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Section */}
      <section className="py-16 lg:py-24 bg-[#F9FAFB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-6">
              Available on Multiple Platforms
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Our products are designed to work seamlessly across all your devices.
              Whether you're on iOS, Android, or the web, you'll have access to the
              same powerful features and synchronized data.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white px-6 py-3 rounded-lg shadow-sm border border-gray-200">
                <span className="font-medium text-[#111827]">iOS</span>
              </div>
              <div className="bg-white px-6 py-3 rounded-lg shadow-sm border border-gray-200">
                <span className="font-medium text-[#111827]">Android</span>
              </div>
              <div className="bg-white px-6 py-3 rounded-lg shadow-sm border border-gray-200">
                <span className="font-medium text-[#111827]">Web</span>
              </div>
              <div className="bg-white px-6 py-3 rounded-lg shadow-sm border border-gray-200">
                <span className="font-medium text-[#111827]">Desktop</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-[#1E3A8A] to-[#10B981] p-8 lg:p-12 rounded-2xl text-white">
            <h2 className="text-3xl font-bold mb-4 text-center">
              Quality You Can Trust
            </h2>
            <p className="text-lg text-white/90 leading-relaxed text-center mb-8">
              All our products undergo rigorous testing and quality assurance
              processes. We prioritize security, performance, and user experience
              in every application we build.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold mb-1">99.9%</div>
                <div className="text-white/80 text-sm">Uptime</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">256-bit</div>
                <div className="text-white/80 text-sm">Encryption</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">24/7</div>
                <div className="text-white/80 text-sm">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

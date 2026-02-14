import { Shield, FileText, Users, Lock, Mail, Database } from "lucide-react";

export function PrivacyPolicyPage() {
  const lastUpdated = "February 14, 2026";

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-[#F9FAFB] py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-[#1E3A8A]/10 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Shield className="h-8 w-8 text-[#1E3A8A]" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111827] mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-gray-600">
              Last Updated: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            {/* Introduction */}
            <div className="mb-12">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-[#1E3A8A]/10 rounded-lg flex items-center justify-center mr-3">
                  <FileText className="h-5 w-5 text-[#1E3A8A]" />
                </div>
                <h2 className="text-3xl font-bold text-[#111827] m-0">
                  1. Introduction
                </h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                SOFTWARE AND MEDIA SERVICES LTD ("we," "our," or "us") is
                committed to protecting your privacy. This Privacy Policy explains
                how we collect, use, disclose, and safeguard your information when
                you use our mobile applications, websites, and services
                (collectively, the "Services").
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                By using our Services, you agree to the collection and use of
                information in accordance with this Privacy Policy. If you do not
                agree with the terms of this Privacy Policy, please do not access
                or use our Services.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="mb-12">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-[#10B981]/10 rounded-lg flex items-center justify-center mr-3">
                  <Database className="h-5 w-5 text-[#10B981]" />
                </div>
                <h2 className="text-3xl font-bold text-[#111827] m-0">
                  2. Information We Collect
                </h2>
              </div>

              <h3 className="text-xl font-semibold text-[#111827] mt-6 mb-3">
                2.1 Personal Information
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We may collect personal information that you voluntarily provide
                to us when you:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2 text-gray-700">
                <li>Register for an account</li>
                <li>Use our applications or services</li>
                <li>Contact us for support or inquiries</li>
                <li>Subscribe to our newsletters or communications</li>
                <li>Participate in surveys or promotions</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                This information may include your name, email address, phone
                number, and any other information you choose to provide.
              </p>

              <h3 className="text-xl font-semibold text-[#111827] mt-6 mb-3">
                2.2 Automatically Collected Information
              </h3>
              <p className="text-gray-700 leading-relaxed">
                When you access our Services, we may automatically collect certain
                information, including:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2 text-gray-700">
                <li>Device information (device type, operating system, unique device identifiers)</li>
                <li>Log data (IP address, browser type, pages visited, time and date of visits)</li>
                <li>Usage data (features used, actions taken within the application)</li>
                <li>Location data (with your permission)</li>
              </ul>

              <h3 className="text-xl font-semibold text-[#111827] mt-6 mb-3">
                2.3 Cookies and Tracking Technologies
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We use cookies and similar tracking technologies to track activity
                on our Services and store certain information. You can instruct
                your browser to refuse all cookies or to indicate when a cookie is
                being sent.
              </p>
            </div>

            {/* How We Use Your Information */}
            <div className="mb-12">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-[#6366F1]/10 rounded-lg flex items-center justify-center mr-3">
                  <Users className="h-5 w-5 text-[#6366F1]" />
                </div>
                <h2 className="text-3xl font-bold text-[#111827] m-0">
                  3. How We Use Your Information
                </h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                We use the collected information for various purposes:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2 text-gray-700">
                <li>To provide, operate, and maintain our Services</li>
                <li>To improve, personalize, and expand our Services</li>
                <li>To understand and analyze how you use our Services</li>
                <li>To develop new products, services, features, and functionality</li>
                <li>
                  To communicate with you, including for customer service, updates,
                  and marketing purposes
                </li>
                <li>To process your transactions and manage your account</li>
                <li>To detect, prevent, and address technical issues and security threats</li>
                <li>To comply with legal obligations and enforce our terms</li>
              </ul>
            </div>

            {/* Data Storage and Security */}
            <div className="mb-12">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center mr-3">
                  <Lock className="h-5 w-5 text-[#F59E0B]" />
                </div>
                <h2 className="text-3xl font-bold text-[#111827] m-0">
                  4. Data Storage and Security
                </h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                We implement appropriate technical and organizational security
                measures to protect your personal information against unauthorized
                access, alteration, disclosure, or destruction. These measures
                include:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2 text-gray-700">
                <li>Encryption of data in transit and at rest using industry-standard protocols</li>
                <li>Regular security assessments and updates</li>
                <li>Access controls and authentication mechanisms</li>
                <li>Secure server infrastructure</li>
                <li>Employee training on data protection and privacy</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                However, no method of transmission over the Internet or electronic
                storage is 100% secure. While we strive to use commercially
                acceptable means to protect your personal information, we cannot
                guarantee its absolute security.
              </p>

              <h3 className="text-xl font-semibold text-[#111827] mt-6 mb-3">
                4.1 Data Retention
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We retain your personal information only for as long as necessary
                to fulfill the purposes outlined in this Privacy Policy, unless a
                longer retention period is required or permitted by law.
              </p>
            </div>

            {/* Your Rights */}
            <div className="mb-12">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-[#EC4899]/10 rounded-lg flex items-center justify-center mr-3">
                  <Shield className="h-5 w-5 text-[#EC4899]" />
                </div>
                <h2 className="text-3xl font-bold text-[#111827] m-0">
                  5. Your Rights and Choices
                </h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Depending on your location, you may have certain rights regarding
                your personal information:
              </p>

              <h3 className="text-xl font-semibold text-[#111827] mt-6 mb-3">
                5.1 Access and Portability
              </h3>
              <p className="text-gray-700 leading-relaxed">
                You have the right to request access to the personal information we
                hold about you and to receive a copy of that information in a
                structured, commonly used format.
              </p>

              <h3 className="text-xl font-semibold text-[#111827] mt-6 mb-3">
                5.2 Correction and Update
              </h3>
              <p className="text-gray-700 leading-relaxed">
                You have the right to request correction of any inaccurate personal
                information we hold about you and to update your information.
              </p>

              <h3 className="text-xl font-semibold text-[#111827] mt-6 mb-3">
                5.3 Deletion
              </h3>
              <p className="text-gray-700 leading-relaxed">
                You have the right to request deletion of your personal information,
                subject to certain exceptions (such as legal obligations or
                legitimate business purposes).
              </p>

              <h3 className="text-xl font-semibold text-[#111827] mt-6 mb-3">
                5.4 Opt-Out
              </h3>
              <p className="text-gray-700 leading-relaxed">
                You can opt out of receiving promotional communications from us by
                following the unsubscribe instructions in those communications or by
                contacting us directly.
              </p>
            </div>

            {/* Third-Party Services */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-[#111827] mb-4">
                6. Third-Party Services
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Our Services may contain links to third-party websites, applications,
                or services that are not operated by us. We are not responsible for
                the privacy practices of these third parties. We encourage you to
                review the privacy policies of any third-party services you access.
              </p>

              <h3 className="text-xl font-semibold text-[#111827] mt-6 mb-3">
                6.1 Service Providers
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We may employ third-party companies and individuals to facilitate our
                Services, provide services on our behalf, perform service-related
                functions, or assist us in analyzing how our Services are used. These
                third parties have access to your personal information only to perform
                specific tasks on our behalf and are obligated not to disclose or use
                it for any other purpose.
              </p>

              <h3 className="text-xl font-semibold text-[#111827] mt-6 mb-3">
                6.2 Analytics
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We may use third-party analytics services to monitor and analyze the
                use of our Services. These services may use cookies and similar
                technologies to collect and analyze information about use of the
                Services and report on activities and trends.
              </p>
            </div>

            {/* Children's Privacy */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-[#111827] mb-4">
                7. Children's Privacy
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Our Services are not intended for children under the age of 13. We do
                not knowingly collect personal information from children under 13. If
                you are a parent or guardian and you are aware that your child has
                provided us with personal information, please contact us. If we become
                aware that we have collected personal information from children without
                verification of parental consent, we take steps to remove that
                information from our servers.
              </p>
            </div>

            {/* International Data Transfers */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-[#111827] mb-4">
                8. International Data Transfers
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Your information, including personal information, may be transferred to
                and maintained on computers located outside of your state, province,
                country, or other governmental jurisdiction where the data protection
                laws may differ from those in your jurisdiction.
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                We take appropriate safeguards to ensure that your personal information
                remains protected in accordance with this Privacy Policy. If you are
                located outside England and Wales and choose to provide information to
                us, please note that we transfer the information to our servers and
                process it there.
              </p>
            </div>

            {/* Changes to This Privacy Policy */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-[#111827] mb-4">
                9. Changes to This Privacy Policy
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We may update our Privacy Policy from time to time. We will notify you
                of any changes by posting the new Privacy Policy on this page and
                updating the "Last Updated" date at the top of this Privacy Policy.
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                You are advised to review this Privacy Policy periodically for any
                changes. Changes to this Privacy Policy are effective when they are
                posted on this page. Your continued use of our Services after any
                modifications to the Privacy Policy will constitute your acknowledgment
                of the modifications and your consent to abide and be bound by the
                modified Privacy Policy.
              </p>
            </div>

            {/* Legal Basis for Processing */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-[#111827] mb-4">
                10. Legal Basis for Processing (GDPR)
              </h2>
              <p className="text-gray-700 leading-relaxed">
                If you are from the European Economic Area (EEA), our legal basis for
                collecting and using your personal information depends on the
                information concerned and the context in which we collect it. We process
                your personal information based on:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2 text-gray-700">
                <li>Your consent</li>
                <li>Performance of a contract with you</li>
                <li>Compliance with legal obligations</li>
                <li>Our legitimate interests (which are not overridden by your data protection rights)</li>
              </ul>
            </div>

            {/* Contact Information */}
            <div className="mb-12">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-[#1E3A8A]/10 rounded-lg flex items-center justify-center mr-3">
                  <Mail className="h-5 w-5 text-[#1E3A8A]" />
                </div>
                <h2 className="text-3xl font-bold text-[#111827] m-0">
                  11. Contact Us
                </h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                If you have any questions about this Privacy Policy, your rights, or our
                privacy practices, please contact us:
              </p>
              <div className="bg-[#F9FAFB] p-6 rounded-xl mt-4">
                <p className="text-gray-700 font-semibold mb-2">
                  SOFTWARE AND MEDIA SERVICES LTD
                </p>
                <p className="text-gray-600">England and Wales</p>
                <p className="text-gray-600 mt-4">
                  For privacy-related inquiries, please use the contact form on our
                  website or send correspondence to the address above.
                </p>
              </div>
            </div>

            {/* Compliance */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-[#111827] mb-4">
                12. Compliance with Laws
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We comply with applicable data protection laws, including but not
                limited to:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2 text-gray-700">
                <li>
                  General Data Protection Regulation (GDPR) for users in the European
                  Economic Area
                </li>
                <li>UK Data Protection Act 2018 for users in the United Kingdom</li>
                <li>
                  California Consumer Privacy Act (CCPA) for users in California
                </li>
                <li>Other applicable regional and local privacy laws</li>
              </ul>
            </div>
          </div>

          {/* Footer Notice */}
          <div className="mt-16 p-8 bg-gradient-to-br from-[#1E3A8A] to-[#10B981] rounded-2xl text-white text-center">
            <Shield className="h-12 w-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-3">Your Privacy Matters</h3>
            <p className="text-white/90 leading-relaxed max-w-2xl mx-auto">
              We are committed to protecting your privacy and ensuring the security
              of your personal information. If you have any concerns or questions,
              please don't hesitate to contact us.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

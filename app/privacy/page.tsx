"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-5xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-foreground/60 mb-12">Last updated: December 2024</p>

        <div className="prose prose-invert max-w-none space-y-8 text-foreground/80">
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Introduction</h2>
            <p>
              Portifol ("we" or "us" or "our") operates the Portifol.com website (the "Site"). This page informs you of
              our policies regarding the collection, use, and disclosure of personal data when you use our Site and the
              choices you have associated with that data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Information Collection and Use</h2>
            <p>
              We collect several different types of information for various purposes to provide and improve our Site.
            </p>

            <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Types of Data Collected</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>Email address</li>
              <li>First name and last name</li>
              <li>Portfolio content and information you choose to share</li>
              <li>Cookies and usage data</li>
              <li>IP address and browser information</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Use of Data</h2>
            <p>Portifol uses the collected data for various purposes:</p>
            <ul className="list-disc list-inside space-y-2 mt-4">
              <li>To provide and maintain our Site</li>
              <li>To notify you about changes to our Site</li>
              <li>To provide customer support</li>
              <li>To gather analysis or valuable information so we can improve our Site</li>
              <li>To monitor the usage of our Site</li>
              <li>To detect, prevent and address technical issues</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Security of Data</h2>
            <p>
              The security of your data is important to us but remember that no method of transmission over the Internet
              or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to
              protect your personal data, we cannot guarantee its absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Third-Party Links</h2>
            <p>
              Our Site may contain links to other sites that are not operated by us. This Privacy Policy applies only to
              our Site, and we bear no responsibility for the privacy practices of third-party websites. We encourage
              you to review their privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new
              Privacy Policy on this page and updating the "effective date" at the top of this Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at{" "}
              <a href="mailto:privacy@portifol.com" className="text-primary hover:underline">
                privacy@portifol.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 mt-4">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of marketing communications</li>
              <li>Data portability in certain circumstances</li>
            </ul>
            <p className="mt-4">
              To exercise any of these rights, please contact us at{" "}
              <a href="mailto:privacy@portifol.com" className="text-primary hover:underline">
                privacy@portifol.com
              </a>
            </p>
          </section>
        </div>

        <div className="mt-12 pt-12 border-t border-border">
          <p className="text-foreground/60">
            <Link href="/" className="text-primary hover:underline">
              Back to home
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  )
}

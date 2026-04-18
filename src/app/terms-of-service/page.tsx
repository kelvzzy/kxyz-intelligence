import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for KxyZ-Intelligence — kiyke.click',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen" style={{ background: 'var(--navy)' }}>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <p className="section-label mb-3">Legal</p>
        <h1 className="font-bold mb-2" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#f0f6ff' }}>
          Terms of Service
        </h1>
        <p className="text-sm mb-8" style={{ color: '#3d5a80' }}>Last updated: April 17, 2025</p>

        <div className="space-y-5 prose-article">
          <p>
            By accessing and using kiyke.click, you accept and agree to be bound by the terms and
            provisions of this agreement.
          </p>

          <h2>Use of the Website</h2>
          <p>
            This website is provided for informational and professional purposes. You agree to use this
            website only for lawful purposes and in a manner that does not infringe the rights of others.
          </p>

          <h2>Intellectual Property</h2>
          <p>
            All content on this website — including articles, designs, graphics, and code — is the
            intellectual property of KxyZ-Intelligence unless otherwise stated. You may not reproduce,
            distribute, or create derivative works without explicit written permission.
          </p>

          <h2>Disclaimer</h2>
          <p>
            The information on this website is provided "as is" without warranty of any kind. KxyZ-Intelligence
            makes no representations or warranties regarding the accuracy or completeness of any content.
            Articles and insights represent professional opinions and should not be construed as legal,
            financial, or technical advice for your specific situation.
          </p>

          <h2>Limitation of Liability</h2>
          <p>
            KxyZ-Intelligence shall not be liable for any indirect, incidental, special, consequential,
            or punitive damages resulting from your use of, or inability to use, this website or its content.
          </p>

          <h2>Third-Party Links</h2>
          <p>
            This website may contain links to third-party websites. These links are provided for your
            convenience only. We have no control over the content of those sites and accept no responsibility
            for them.
          </p>

          <h2>Advertising</h2>
          <p>
            This website displays advertisements served by Google AdSense and other advertising networks.
            These advertisements are clearly identified and we are not responsible for the content of
            third-party advertisements.
          </p>

          <h2>Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. Continued use of the website after
            changes constitutes acceptance of the new terms.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these Terms of Service should be sent to{' '}
            <a href="mailto:hello@kiyke.click">hello@kiyke.click</a>.
          </p>
        </div>
      </div>
    </main>
  );
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for KxyZ-Intelligence — kiyke.click',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen" style={{ background: 'var(--navy)' }}>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <p className="section-label mb-3">Legal</p>
        <h1 className="font-bold mb-2" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#f0f6ff' }}>
          Privacy Policy
        </h1>
        <p className="text-sm mb-8" style={{ color: '#3d5a80' }}>Last updated: April 17, 2025</p>

        <div className="space-y-5 prose-article">
          <p>
            KxyZ-Intelligence ("we", "us", or "our") operates the website kiyke.click. This page informs
            you of our policies regarding the collection, use, and disclosure of personal information when
            you use our website.
          </p>

          <h2>Information We Collect</h2>
          <p>We collect information in the following ways:</p>
          <ul>
            <li><strong>Usage Data</strong>: Automatically collected information including your IP address, browser type, pages visited, time spent, and referring URLs.</li>
            <li><strong>Contact Information</strong>: When you contact us, we collect your name and email address.</li>
            <li><strong>Cookies</strong>: We use cookies and similar tracking technologies to track activity on our website.</li>
          </ul>

          <h2>How We Use Your Information</h2>
          <ul>
            <li>To provide and maintain our website</li>
            <li>To analyze usage and improve our content</li>
            <li>To respond to your inquiries</li>
            <li>To display relevant advertisements via Google AdSense</li>
          </ul>

          <h2>Google AdSense & Advertising</h2>
          <p>
            We use Google AdSense to display advertisements. Google uses cookies to serve ads based on
            your prior visits to our website or other websites. You may opt out of personalized advertising
            by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.
          </p>
          <p>
            Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits.
            Google's use of advertising cookies enables it and its partners to serve ads based on your visit
            to our site and/or other sites on the Internet.
          </p>

          <h2>Cookies</h2>
          <p>
            Cookies are files with a small amount of data sent to your browser from a website and stored on
            your device. You can instruct your browser to refuse all cookies or to indicate when a cookie is
            being sent. However, if you do not accept cookies, some portions of our website may not function properly.
          </p>

          <h2>Third-Party Services</h2>
          <p>We may employ third-party services including:</p>
          <ul>
            <li><strong>Google Analytics</strong> — for website traffic analysis</li>
            <li><strong>Google AdSense</strong> — for advertising</li>
            <li><strong>Vercel Analytics</strong> — for performance monitoring</li>
          </ul>
          <p>These third parties have access to your personal information only to perform specific tasks on our behalf and are obligated not to disclose or use it for any other purpose.</p>

          <h2>Data Security</h2>
          <p>
            The security of your personal information is important to us. We implement commercially
            reasonable security measures to protect your data. However, no method of transmission over
            the Internet is 100% secure.
          </p>

          <h2>Children's Privacy</h2>
          <p>
            Our website does not address anyone under the age of 13. We do not knowingly collect personally
            identifiable information from children under 13.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            We may update our Privacy Policy from time to time. We will notify you of any changes by
            posting the new Privacy Policy on this page with an updated date.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at{' '}
            <a href="mailto:hello@kiyke.click">hello@kiyke.click</a>.
          </p>
        </div>
      </div>
    </main>
  );
}

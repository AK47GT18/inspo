import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy & Terms",
  description: "Motive Companies privacy policy and terms of use.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-surface-dark text-ink-inverse py-section border-b border-border-dark">
        <div className="max-w-[1440px] mx-auto px-gutter-lg lg:px-page-margin">
          <span className="font-label text-label-mono uppercase text-ink-muted-dark">
            Legal
          </span>
          <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-ink-inverse mt-gutter-md">
            Privacy Policy &amp; Terms
          </h1>
        </div>
      </section>

      <section className="bg-surface text-ink-primary py-section">
        <div className="max-w-3xl mx-auto px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-lg">
          <p className="font-body text-body-lg text-ink-primary">
            Motive Companies, LLC (&ldquo;Motive&rdquo;) is committed to protecting the privacy and security of our customers, partners, and visitors.
          </p>
          <p className="font-body text-body-md text-ink-muted">
            Information submitted through consultation or contact forms is used solely to respond to your operational, energy, connectivity, or infrastructure inquiries. We do not sell personal data to third parties.
          </p>
          <p className="font-body text-body-md text-ink-muted">
            For questions regarding our privacy practices or terms of service, contact Malawi Headquarters at Plot 42, Area 3, Kamuzu Procession Rd., Lilongwe, Malawi or call +265 1 755 250.
          </p>
        </div>
      </section>
    </>
  );
}

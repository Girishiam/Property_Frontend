import React from 'react';
import SectionHeader from '../../components/ui/SectionHeader';

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-32 pb-24 transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-4">
                <SectionHeader title="Privacy Policy" subtitle="Last Updated: January 2026" theme="light" />

                <div className="glass dark:glass-dark p-8 md:p-12 rounded-2xl space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
                    <section>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">1. Information We Collect</h3>
                        <p className="mb-4">
                            We collect information you provide directly to us, such as when you fill out a contact form, request information, or communicate with us. This may include your name, email address, phone number, and company name.
                        </p>
                        <p>
                            We may also automatically collect certain information about your device and usage of our website, including your IP address, browser type, and operating system.
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">2. How We Use Your Information</h3>
                        <p>
                            We use the information we collect to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mt-2">
                            <li>Provide, maintain, and improve our services.</li>
                            <li>Respond to your comments, questions, and requests.</li>
                            <li>Send you technical notices, updates, and support messages.</li>
                            <li>Communicate with you about products, services, and events.</li>
                        </ul>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">3. Data Security</h3>
                        <p>
                            We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction. However, no internet transmission is completely secure.
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">4. Cookies</h3>
                        <p>
                            We use cookies and similar tracking technologies to track the activity on our Service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">5. Contact Us</h3>
                        <p>
                            If you have any questions about this Privacy Policy, please contact us at <span className="text-neon-cyan font-semibold">legal@higcompanies.com</span>.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;

import React from 'react';
import SectionHeader from '../../components/ui/SectionHeader';

const TermsOfService = () => {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-32 pb-24 transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-4">
                <SectionHeader title="Terms of Service" subtitle="Last Updated: January 2026" theme="light" />

                <div className="glass dark:glass-dark p-8 md:p-12 rounded-2xl space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
                    <section>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">1. Acceptance of Terms</h3>
                        <p>
                            By accessing or using the HIG Companies website, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">2. Use License</h3>
                        <p className="mb-4">
                            Permission is granted to temporarily download one copy of the materials (information or software) on HIG Companies' website for personal, non-commercial transitory viewing only.
                        </p>
                        <p>
                            This is the grant of a license, not a transfer of title, and under this license you may not:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mt-2">
                            <li>Modify or copy the materials;</li>
                            <li>Use the materials for any commercial purpose, or for any public display;</li>
                            <li>Attempt to decompile or reverse engineer any software contained on HIG Companies' website;</li>
                            <li>Remove any copyright or other proprietary notations from the materials.</li>
                        </ul>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">3. Disclaimer</h3>
                        <p>
                            The materials on HIG Companies' website are provided on an 'as is' basis. HIG Companies makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">4. Limitations</h3>
                        <p>
                            In no event shall HIG Companies or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on HIG Companies' website.
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">5. Governing Law</h3>
                        <p>
                            These terms and conditions are governed by and construed in accordance with the laws of the State of New York and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default TermsOfService;

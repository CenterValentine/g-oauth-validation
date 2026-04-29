export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Privacy Policy</h1>
      <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
        <section>
          <h2 className="text-xl font-bold text-gray-800">1. Introduction</h2>
          <p>
            g-oauth-validation is committed to protecting the financial data and privacy of advisors and their clients. This policy explains how we collect, use, and safeguard information when you use our AI-powered workflow tool.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800">2. Data We Collect from Google Services</h2>
          <p>
            When you authorize our application via Google OAuth, we access the following "Read-Only" data:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Gmail:</strong> We scan specific, user-defined email threads to identify client progress and automate form-filling tasks. We do not store your entire inbox; we only process emails that match your specified filters.
            </li>
            <li>
              <strong>Google Calendar:</strong> We read upcoming events to sync client milestones with your Kanban board.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800">3. Use of AI and RAG (Retrieval-Augmented Generation)</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Policy Grounding:</strong> Our AI uses advisor-provided policy documents to ensure all drafted forms and communications are compliant with your specific firm's standards.
            </li>
            <li>
              <strong>No Training on Your Data:</strong> We explicitly do NOT use your clients' PII or your private firm data to train base AI models. Your data remains siloed in your specific organization's encrypted database.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800">4. Financial Compliance & Data Protection</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Siloed Architecture:</strong> Data for Organization A is never accessible or used to inform the AI for Organization B.
            </li>
            <li>
              <strong>Auditability:</strong> Every action taken by the AI or a user is recorded in a tamper-evident audit log, suitable for SEC/FINRA review.
            </li>
            <li>
              <strong>Encryption:</strong> All data is encrypted using AES-256 at rest and TLS 1.2 or higher in transit.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800">5. Data Sharing and Disclosure</h2>
          <p>
            We do not sell your data. We only share data with third-party service providers (like our AI processing partners) under strict confidentiality agreements and only to provide the service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800">6. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at support@g-oauth-validation.com.
          </p>
        </section>
      </div>
    </div>
  );
}

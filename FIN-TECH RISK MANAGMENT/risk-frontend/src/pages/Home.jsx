export default function Home() {
  return (
    <div className="bg-white text-gray-800">
      {/* Section 1 */}
      <section className="flex flex-col md:flex-row items-center max-w-6xl mx-auto py-12 px-6 gap-8">
        <img
          src="/home1.jpg"
          alt="Fintech"
          className="w-full md:w-1/2 rounded-lg shadow-lg object-cover"
        />
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-green-700 mb-4">Innovative Banking Solutions</h2>
          <p className="text-lg leading-relaxed">
            Our platform brings cutting-edge financial technology to help you secure loans with ease,
            manage your finances, and invest smarter. We aim to make banking more transparent and
            accessible for everyone.
          </p>
        </div>
      </section>

      {/* Section 2 */}
      <section className="flex flex-col md:flex-row-reverse items-center max-w-6xl mx-auto py-12 px-6 gap-8 bg-gray-50">
        <img
          src="/home2.jpg"
          alt="Loan Services"
          className="w-full md:w-1/2 rounded-lg shadow-lg object-cover"
        />
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-green-700 mb-4">Flexible Loan Options</h2>
          <p className="text-lg leading-relaxed">
            Whether it’s a personal loan, home loan, or business funding, we provide flexible plans
            tailored to your needs. Experience fast approvals and competitive interest rates.
          </p>
        </div>
      </section>

      {/* Section 3 */}
      <section className="flex flex-col md:flex-row items-center max-w-6xl mx-auto py-12 px-6 gap-8">
        <img
          src="/home3.jpg"
          alt="Financial Growth"
          className="w-full md:w-1/2 rounded-lg shadow-lg object-cover"
        />
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-green-700 mb-4">Empowering Financial Growth</h2>
          <p className="text-lg leading-relaxed">
            We’re here to help you grow. From savings tools to investment advice, our services are
            designed to support your journey toward long-term financial security and independence.
          </p>
        </div>
      </section>
    </div>
  );
}

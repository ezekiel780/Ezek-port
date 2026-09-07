export default function Education() {
  return (
    <section className="pt-12">
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-bold text-gray-900">
          Education & Certifications
        </h2>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-2xl font-semibold">B.Sc (Ed) Mathematics</h3>
          <p className="text-gray-600">University of Lagos — 2019 – 2025</p>
          <p className="mt-2 text-gray-600">
            Relevant Coursework: Algorithms, Probability, Linear Algebra,
            Numerical Methods, Statistics
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold">Certifications</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-600">
            <li>
              <strong>KCNA:</strong> Kubernetes & Cloud Native Associate — The
              Linux Foundation (2026)
            </li>
            <li>Database Design & Dimensional Modeling — DataCamp (2026)</li>
            <li>
              Transactions & Error Handling in SQL Server — DataCamp (2026)
            </li>
            <li>Data Structures & Algorithms — DataCamp (2026)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

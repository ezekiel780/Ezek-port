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
        </div>

        <div>
          <h3 className="text-2xl font-semibold">Certifications</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-600">
            <li>
              <strong>KCNA: Kubernetes & Cloud Native Associate</strong> — The
              Linux Foundation
            </li>
            <li>
              <strong>DataCamp:</strong> Database Design; SQL Server
              Transactions; Data Structures & Algorithms; DevOps for Data
              Engineering.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

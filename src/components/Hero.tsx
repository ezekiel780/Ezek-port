import Link from "next/link";

export default function Hero() {
  return (
    <section className="mt-8 rounded-lg bg-linear-to-r from-blue-600 to-blue-800 shadow-lg">
      <div className="my-8 px-8 py-16 text-center text-white">
        <h1 className="mb-6 text-4xl font-bold md:text-5xl">
          Balogun Ezekiel Oluwatosin
        </h1>
        <p className="mb-6 text-xl font-semibold md:text-2xl">
          Senior Software Engineer | Solution Architect | CNCF KCNA Certified
        </p>
        <p className="mx-auto mb-8 max-w-3xl text-lg md:text-xl">
          Senior Software Engineer and Solution Architect with 5+ years across
          fintech, healthcare, legal publishing and EdTech. Lead the
          architecture, backend and cloud infrastructure of DYNASTY, an
          AI-powered multi-tenant HR platform in Java (Spring Boot). Strong in
          transactional integrity, idempotent payment APIs, access control and
          production incident response.
        </p>
        <Link
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-md border-2 border-white px-8 py-3 text-lg font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-blue-700"
        >
          View My Resume
        </Link>
      </div>
    </section>
  );
}

import Link from "next/link";

export default function Hero() {
  return (
    <section className="mt-8 rounded-lg bg-linear-to-r from-blue-600 to-blue-800 shadow-lg">
      <div className="my-8 px-8 py-16 text-center text-white">
        <h1 className="mb-6 text-4xl font-bold md:text-5xl">
          Balogun Ezekiel Oluwatosin
        </h1>
        <h3 className="mb-4 text-2xl font-semibold">Howdy 👋</h3>
        <p className="mx-auto mb-8 max-w-3xl text-lg md:text-xl">
          I am a Full-Stack Software Engineer and CNCF Certified Cloud Native
          Engineer with 5+ years of experience building scalable fintech,
          healthcare, and EdTech platforms — specialising in event-driven
          systems, idempotent payment APIs, webhook handling, and transactional
          data integrity at scale.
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

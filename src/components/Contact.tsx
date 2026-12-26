import Link from "next/link";

export default function Contact() {
  return (
    <section className="pt-12">
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-bold text-gray-900">Contact</h2>
      </div>

      <div className="flex flex-col items-center gap-3 text-center text-gray-700">
        <p>
          <strong>Email:</strong>{" "}
          <a
            href="mailto:ezekielbalogun56@gmail.com"
            className="text-blue-600 hover:underline"
          >
            ezekielbalogun56@gmail.com
          </a>
        </p>
        <p>
          <strong>Phone:</strong>{" "}
          <a
            href="tel:+2349018391336"
            className="text-blue-600 hover:underline"
          >
            +234 901 839 1336
          </a>
        </p>
        <p>
          <strong>Location:</strong> Lagos, Nigeria
        </p>
        <p className="space-x-3">
          <Link
            href="https://ordfellow.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            ordfellow.com
          </Link>
          <Link
            href="https://github.com/ezekiel780"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            GitHub
          </Link>
          <Link
            href="https://linkedin.com/in/balogun-ezekiel-474a90323"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            LinkedIn
          </Link>
        </p>
      </div>
    </section>
  );
}

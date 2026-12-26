import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section className="pt-12">
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-bold text-gray-900">Skills</h2>
      </div>
      <ul className="flex flex-wrap justify-center gap-3">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-md border border-gray-300 px-4 py-2 text-gray-700"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

import { experience } from "@/data/experience";
import ExperienceCard from "./ExperienceCard";

export default function Experience() {
  return (
    <section className="pt-12">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-gray-900">Work Experience</h2>
      </div>
      <div className="space-y-2">
        {experience.map((item, index) => (
          <div key={item.id}>
            <ExperienceCard item={item} />
            {index < experience.length - 1 && (
              <hr className="my-6 border-gray-200" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

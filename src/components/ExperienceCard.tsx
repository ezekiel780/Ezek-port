import Link from "next/link";
import { ExperienceItem } from "@/data/experience";

interface ExperienceCardProps {
  item: ExperienceItem;
}

export default function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <div className="flex flex-col gap-2 py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-2xl font-bold text-gray-800">{item.role}</h3>
        {item.period && (
          <span className="text-sm font-medium text-gray-500">
            {item.period}
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {item.companyUrl ? (
          <Link
            href={item.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-semibold text-blue-600 hover:underline"
          >
            {item.company}
          </Link>
        ) : (
          <span className="text-lg font-semibold text-gray-800">
            {item.company}
          </span>
        )}
        <span className="text-sm text-gray-500">· {item.location}</span>
      </div>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-600">
        {item.bullets.map((bullet, i) => (
          <li key={i}>{bullet}</li>
        ))}
      </ul>
    </div>
  );
}

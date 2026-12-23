import { portfolio } from "@/content/portfolio";

export function ResumeApp() {
  return (
    <div className="space-y-3 text-dark-brown">
      <h2 className="text-xl font-semibold">Resume</h2>
      {portfolio.experience.length > 0 ? (
        <ol className="space-y-2">
          {portfolio.experience.map((experience) => (
            <li key={experience.id} className="rounded border border-dark-brown bg-paper-bg p-3">
              <h3 className="font-semibold">{experience.title}</h3>
              <p className="text-xs">{experience.organization} • {experience.start}{experience.end ? `–${experience.end}` : ""}</p>
              <p className="mt-1 text-sm">{experience.summary}</p>
            </li>
          ))}
        </ol>
      ) : <p className="rounded border border-dark-brown bg-paper-bg p-3 text-sm">Experience details are not configured yet.</p>}
      {portfolio.resume.isAvailable && portfolio.resume.href ? (
        <a href={portfolio.resume.href} className="focus-ring inline-block rounded border border-dark-brown px-3 py-1 text-sm hover:bg-beige">
          {portfolio.resume.label}
        </a>
      ) : <p className="text-xs">{portfolio.resume.label}.</p>}
    </div>
  );
}

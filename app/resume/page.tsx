import RetroContainer from "@/components/layout/RetroContainer";
import { portfolio } from "@/content/portfolio";

export default function ResumePage() {
  return (
    <RetroContainer>
      <h1 className="text-2xl font-semibold">Resume</h1>
      {portfolio.experience.length > 0 ? (
        <ol className="mt-6 space-y-4">
          {portfolio.experience.map((experience) => (
            <li key={experience.id} className="rounded border-2 border-dark-brown p-4">
              <h2 className="text-lg font-semibold">{experience.title}</h2>
              <p className="text-sm">{experience.organization} • {experience.start}{experience.end ? `–${experience.end}` : ""}</p>
              <p className="mt-2">{experience.summary}</p>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-6 rounded border-2 border-dark-brown p-4">Experience details are not configured yet.</p>
      )}
      {portfolio.resume.isAvailable && portfolio.resume.href ? (
        <a href={portfolio.resume.href} className="focus-ring mt-6 inline-block rounded border-2 border-dark-brown px-4 py-2 hover:bg-beige">
          {portfolio.resume.label}
        </a>
      ) : (
        <p className="mt-6 text-sm">{portfolio.resume.label}.</p>
      )}
    </RetroContainer>
  );
}
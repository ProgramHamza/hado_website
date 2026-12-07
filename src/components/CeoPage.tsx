import { useEffect } from "react";
import { useLang } from "../i18n";

/** Unlisted profile page, shown only at /ceo. It is not linked from the main site. */
export function CeoPage() {
  const { t } = useLang();
  const c = t.ceo;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${c.name}, ${c.role} | Hado`;
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex, nofollow";
    document.head.appendChild(robots);
    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, [c.name, c.role]);

  return (
    <main className="min-h-screen py-[clamp(48px,8vw,110px)]">
      <div className="wrap">
        <a href="/" className="display text-[28px] leading-none no-underline">
          Hado
        </a>
        <article className="mt-[clamp(40px,7vw,96px)] grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <div className="aspect-[4/5] overflow-hidden rounded-lg bg-ink/5 md:aspect-[4/5]">
            <img
              src="/team/daniel.webp"
              alt={c.photoAlt}
              className="h-full w-full object-cover"
              style={{ objectPosition: "64% 35%" }}
            />
          </div>
          <div className="border-t border-ink pt-6">
            <h1 className="display m-0 text-[clamp(38px,5vw,68px)] leading-none">{c.name}</h1>
            <div className="mt-2 mb-5 text-[15px] font-semibold text-sig">{c.role}</div>
            <p className="mb-6 max-w-[36em] text-mut">{c.bio}</p>
            <ul className="m-0 list-none p-0">
              {c.highlights.map((h) => (
                <li key={h} className="border-t border-line py-3 text-[15.5px]">
                  {h}
                </li>
              ))}
            </ul>
            <a href="/" className="mt-8 inline-block text-[14.5px] font-semibold text-sig no-underline">
              {c.back}
            </a>
          </div>
        </article>
      </div>
    </main>
  );
}

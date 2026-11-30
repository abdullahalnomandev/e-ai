import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjectBySlug, projects } from "@/features/site/data/projects";
import { AppSurfaceRoutePage, appSurfaceMetadata } from "@/features/site/apps/app-surface-route";
import { isWorkspaceSurfaceSlug } from "@/features/site/apps/app-surface-slug";
import { ProductVisual } from "@/features/site/components/work/ProductVisual";
import { PillButton } from "@/features/site/components/ui/Button";
import { Footer } from "@/features/site/components/Footer";

type Props = { params: Promise<{ slug: string; locale: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (isWorkspaceSurfaceSlug(slug)) return appSurfaceMetadata(slug, { params });
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Work — Eury AI" };
  return {
    title: `${project.title} — Eury AI`,
    description: project.tagline,
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;

  // Workspace products render the Extension-style marketing page at their /work/<slug> URL.
  if (isWorkspaceSurfaceSlug(slug)) return <AppSurfaceRoutePage slug={slug} params={params} />;

  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <main className="min-h-screen bg-paper text-ink">
        <article className="container-site pb-24 pt-28 md:pb-32 md:pt-32">
          <p className="label-mono mb-4 text-accent">{project.category}</p>
          <h1 className="heading mb-3 max-w-4xl text-[40px] leading-[1.05] text-ink sm:text-[52px] md:text-[60px]">
            {project.title}
          </h1>
          <p className="mb-10 max-w-2xl text-[18px] text-ink-muted md:text-[20px]">
            {project.tagline}
          </p>

          <div className="mb-16 aspect-[4/3] max-w-5xl overflow-hidden rounded-[22px] border border-ink/10 shadow-[0_40px_90px_-40px_rgba(17,19,24,0.5)] sm:aspect-[16/10] md:rounded-[28px]">
            <ProductVisual project={project} variant="detail" />
          </div>

          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-8">
              <section>
                <h2 className="heading mb-4 text-[24px] md:text-[28px]">Overview</h2>
                <p className="text-[16px] text-ink-muted md:text-[17px]">
                  {project.overview || project.description}
                </p>
              </section>

              <section>
                <h2 className="heading mb-4 text-[24px] md:text-[28px]">What we built</h2>
                <p className="text-[16px] text-ink-muted md:text-[17px]">
                  {project.description}
                </p>
              </section>

              <section>
                <h2 className="heading mb-4 text-[24px] md:text-[28px]">Key features</h2>
                <ul className="space-y-3">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[16px] text-ink">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </section>

              {project.architecture && (
                <section>
                  <h2 className="heading mb-4 text-[24px] md:text-[28px]">
                    Architecture
                  </h2>
                  <p className="text-[16px] text-ink-muted md:text-[17px]">
                    {project.architecture}
                  </p>
                </section>
              )}

              {project.results.length > 0 && (
                <section>
                  <h2 className="heading mb-4 text-[24px] md:text-[28px]">Results</h2>
                  <ul className="space-y-3">
                    {project.results.map((r) => (
                      <li key={r} className="text-[16px] text-ink">
                        {r}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-8 rounded-card border border-light-border bg-white p-6">
                <div>
                  <p className="label-mono mb-3 text-ink-muted">Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-[10px] border border-light-border bg-paper px-3 py-1.5 text-[13px] text-ink"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="label-mono mb-2 text-ink-muted">Status</p>
                  <p className="text-[15px] capitalize text-ink">{project.status}</p>
                </div>

                {project.link ? (
                  <PillButton href={project.link} label="Visit product" tone="solid" size="md" external />
                ) : (
                  <p className="rounded-btn border border-light-border px-4 py-3 text-center text-[13px] text-ink-muted">
                    {project.status === "proprietary"
                      ? "Proprietary — no public link"
                      : "Internal — no public link"}
                  </p>
                )}
              </div>
            </aside>
          </div>

          <section className="mt-20 rounded-card border border-light-border bg-dark px-8 py-12 text-dark-text md:px-12">
            <h2 className="heading mb-3 text-[28px] md:text-[36px]">
              Need something like this?
            </h2>
            <p className="mb-6 max-w-lg text-[16px] text-dark-muted">
              Tell us about the product or system you want to build.
            </p>
            <PillButton href="mailto:info@hub.eury.ai?subject=Talk%20to%20Eury%20AI" label="Talk to us" tone="glass" size="md" />
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}

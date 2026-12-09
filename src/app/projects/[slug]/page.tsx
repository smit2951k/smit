import Image from "next/image";
import { projects, colors, projectScreenshot } from "@/data/site";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Character } from "@/components/Art";
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: projects.find((p) => p.slug === slug)?.name };
}
export default async function Detail({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const p = projects[i],
    next = projects[(i + 1) % projects.length];
  return (
    <>
      <section className="space detail">
        <small>Selected work / 0{i + 1}</small>
        <h1>{p.name}</h1>
        <div className="chips">
          {[...new Set([p.tag, ...p.groups])].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="window">
          <small>● ● ●　 /　 {p.name}</small>
          {p.url ? <a href={p.url}><Image src={projectScreenshot(p)!} alt={p.name + " website"} width={1440} height={900} sizes="100vw" /><span>Visit live website ↗</span></a> : <div className={colors[i % colors.length]}>
            <Character i={i} />
          </div>}
        </div>
        <dl className="meta">
          {[
            ["Role", "Builder"],
            ["Context", p.tag],
            ["Stack", p.stack],
            ["Link", p.url],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>
                {k === "Link" && v ? (
                  <a href={v}>{new URL(v).host} ↗</a>
                ) : (
                  v || "—"
                )}
              </dd>
            </div>
          ))}
        </dl>
        <h2 className="sub">The idea</h2>
        <p className="lead">{p.desc}</p>
        <div className="three reveal">
          {p.caps.map((c, j) => (
            <h3 className={"box " + colors[j]} key={c}>
              {c}
            </h3>
          ))}
        </div>
      </section>
      {p.flow.length > 0 && <section className="dark space">
        <h2 className="sub">Architecture</h2>
        <div className="flow">
          {p.flow.map((s, j) => (
            <span key={s}>
              {j > 0 && "→　"}
              {s}
            </span>
          ))}
        </div>
        {p.slug === "multithreat" && (
          <>
            <h2 className="sub">The report</h2>
            <p className="lead">
              My internship report is centred on MultiThreat.
            </p>
          </>
        )}
      </section>}
      <Link className="row space" href={"/projects/" + next.slug}>
        Next project / {next.name} ↗
      </Link>
    </>
  );
}






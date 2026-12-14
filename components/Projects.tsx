"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import CornerMarks from "@/components/CornerMarks";
import Gear from "@/components/Gear";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TiltCard from "@/components/TiltCard";
import { profile } from "@/lib/data";

type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  homepage?: string | null;
  owner?: {
    login: string;
  };
};

const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

export default function Projects() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${profile.githubHandle.replace("@", "")}/starred?per_page=100`,
          { headers: { Accept: "application/vnd.github+json" } }
        );
        if (!res.ok) throw new Error("Failed to load repositories");
        const data = (await res.json()) as Repo[];
        if (cancelled) return;
        const username = profile.githubHandle.replace("@", "").toLowerCase();
        // Only show starred repos that belong to this account.
        const seen = new Set<number>();
        const mine = data.filter((repo) => {
          const owner = repo.owner?.login?.toLowerCase();
          if (owner !== username) return false;
          if (seen.has(repo.id)) return false;
          seen.add(repo.id);
          return true;
        });
        setRepos(mine);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="work" className="relative px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            index="I"
            title="The works, on public display."
            description="Starred repositories from the GitHub account — what they are and what they contain, straight from the source."
          />
        </Reveal>

        {status === "loading" && (
          <div className="paper-panel px-6 py-10 text-center">
            <p className="font-hand text-[22px] text-muted">Fetching the archive from GitHub...</p>
          </div>
        )}

        {status === "error" && (
          <div className="paper-panel px-6 py-10 text-center">
            <p className="font-hand text-[22px] text-muted">
              Could not load the archive right now.
            </p>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-label text-[13px] tracking-[0.16em] text-oxide uppercase underline decoration-oxide/30 underline-offset-4"
            >
              View on GitHub <ArrowUpRight size={13} />
            </a>
          </div>
        )}

        {status === "ready" && (
          <div className="grid gap-5 md:grid-cols-2">
            {repos.map((repo, index) => (
              <Reveal key={repo.id} delay={index * 0.06} className={index === 0 ? "md:col-span-2" : ""}>
                <TiltCard className="h-full">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="paper-panel group relative flex h-full flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/55 sm:p-7"
                  >
                    <CornerMarks />

                    <Gear
                      size={170}
                      teeth={14}
                      className="spin-hover pointer-events-none absolute -right-12 -bottom-14 text-ink opacity-[0.07]"
                    />

                    <div className="relative flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="font-label text-[13px] tracking-[0.26em] text-oxide uppercase">
                          Plate {numerals[index] || String(index + 1)}
                        </span>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/30 text-ink-soft transition-all duration-300 group-hover:border-oxide group-hover:bg-oxide group-hover:text-paper-light">
                        <ArrowUpRight size={14} />
                      </span>
                    </div>

                    <h3 className="relative mt-5 font-display text-[24px] font-semibold tracking-[0.01em] text-ink sm:text-2xl">
                      {repo.name}
                    </h3>
                    <p className="relative mt-2.5 max-w-3xl text-[17px] leading-relaxed text-ink-soft">
                      {repo.description || "Repository on GitHub."}
                    </p>

                    {repo.topics && repo.topics.length > 0 && (
                      <div className="relative mt-5 flex flex-wrap gap-2">
                        {repo.topics.slice(0, 6).map((tag) => (
                          <span key={tag} className="stamp !text-[13px]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="relative mt-auto flex items-center gap-2 pt-6 font-label text-[13px] tracking-[0.1em] text-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-oxide/70" />
                      {repo.language || "Source"}
                      <span className="mx-1 text-ink/20">/</span>
                      <span className="truncate">{repo.html_url.replace("https://github.com/", "")}</span>
                    </div>
                  </a>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={0.1} className="mt-9">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-[2px] border border-ink/35 px-5 py-3 font-label text-[13px] tracking-[0.16em] text-ink uppercase transition-all hover:-translate-y-0.5 hover:border-oxide hover:text-oxide"
          >
            <Github size={14} />
            Every repository in the archive
            <ArrowUpRight
              size={13}
              className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-oxide"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Check, Download, HardDrive, Monitor, Terminal } from "lucide-react";
import { useContent } from "@/shared/components/LocaleProvider";
import { FadeIn } from "@/shared/components/ui/FadeIn";
import { FloatingOrbs } from "@/shared/components/ui/FloatingOrbs";
import { SectionReveal } from "@/shared/components/ui/SectionReveal";
import { EuryCodeMarketingHeader } from "@/features/site/eury-code/EuryCodeMarketingHeader";
import { Reveal } from "@/features/site/components/ui/Reveal";
import { useEuryCodeRelease } from "../context/EuryCodeReleaseProvider";
import {
  getAvailablePlatforms,
  getDownloadUrl,
  getPrimaryDownload,
} from "../lib/release";
import type { DesktopPlatform } from "../types";
import { platformFileLabel } from "./EuryCodeDownloadButton";

const platformIcons: Record<DesktopPlatform, typeof Monitor> = {
  darwin: Monitor,
  win32: Monitor,
  linux: Terminal,
};

export function EuryCodeDownload({ siteHeaders = false }: { siteHeaders?: boolean }) {
  const { euryCode } = useContent();
  const { download } = euryCode;
  const { release, detectedPlatform, downloadsReady, loading } = useEuryCodeRelease();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const platforms = getAvailablePlatforms(release);
  const primary =
    mounted && release ? getPrimaryDownload(release, detectedPlatform) : null;
  const version = release?.version?.trim();

  return (
    <section id="download" className="relative overflow-hidden py-10 md:py-24 section-glow">
      <FloatingOrbs />
      <div className="relative mx-auto max-w-7xl px-6">
        {siteHeaders ? (
          <div className="mx-auto max-w-3xl text-center">
            <EuryCodeMarketingHeader
              label={download.label}
              lines={[
                download.title,
                <span key="accent" className="gradient-text-purple">{download.titleAccent}</span>,
              ]}
              subtitle={download.subtitle}
              centered
            />
            {version ? (
              <Reveal kind="rise" delay={0.14}>
                <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent">
                  <HardDrive size={14} />
                  {download.version.replace("{version}", version)}
                </p>
              </Reveal>
            ) : null}
          </div>
        ) : (
          <SectionReveal className="mx-auto max-w-3xl text-center">
            <p className="label-accent label-accent-shimmer mb-4">{download.label}</p>
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              {download.title}{" "}
              <span className="gradient-text-purple">{download.titleAccent}</span>
            </h2>
            <p className="mt-4 text-lg text-muted">{download.subtitle}</p>
            {version ? (
              <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent">
                <HardDrive size={14} />
                {download.version.replace("{version}", version)}
              </p>
            ) : null}
          </SectionReveal>
        )}

        {loading ? (
          <p className="mt-12 text-center text-muted">{download.loading}</p>
        ) : null}

        {!loading && !downloadsReady ? (
          <FadeIn>
            <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-theme bg-surface/60 p-8 text-center">
              <p className="text-muted">{download.unavailable}</p>
            </div>
          </FadeIn>
        ) : null}

        {!loading && downloadsReady && release ? (
          <div className="mt-14 space-y-10">
            {primary ? (
              <FadeIn>
                <div className="mx-auto max-w-3xl rounded-3xl border border-accent/40 bg-gradient-to-br from-accent/15 via-surface/80 to-accent-orange/10 p-8 md:p-10">
                  <p className="text-sm font-medium text-accent">{download.detectedLabel}</p>
                  <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-2xl font-bold">
                        {download.platforms[primary.platform]}
                      </h3>
                      <p className="mt-2 text-sm text-muted">
                        {platformFileLabel(primary.platform, release.version, primary.url)}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {download.install[primary.platform].replace(
                          "{version}",
                          release.version,
                        )}
                      </p>
                    </div>
                    <a
                      href={primary.url}
                      className="btn-primary shrink-0 justify-center !px-8 !py-3.5"
                      download
                    >
                      <Download size={18} />
                      {download.downloadFor.replace(
                        "{platform}",
                        download.platforms[primary.platform],
                      )}
                    </a>
                  </div>
                </div>
              </FadeIn>
            ) : null}

            <div>
              <h3 className="mb-6 text-center text-lg font-semibold">{download.otherPlatforms}</h3>
              <div className="grid gap-6 md:grid-cols-3">
                {platforms.map((platform, index) => {
                  const Icon = platformIcons[platform];
                  const url = getDownloadUrl(release, platform);
                  if (!url) return null;
                  const isDetected = mounted && platform === detectedPlatform;

                  return (
                    <FadeIn key={platform} delay={index * 0.08}>
                      <div
                        className={`card flex h-full flex-col p-6 ${isDetected ? "border-accent/50 ring-1 ring-accent/30" : ""
                          }`}
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <div className="inline-flex rounded-xl bg-accent/10 p-3 text-accent">
                            <Icon size={20} />
                          </div>
                          {isDetected ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-xs text-accent">
                              <Check size={12} />
                              {download.thisDevice}
                            </span>
                          ) : null}
                        </div>
                        <h4 className="text-lg font-semibold">{download.platforms[platform]}</h4>
                        <p className="mt-1 text-sm text-muted">
                          {download.fileTypes[platform]}
                        </p>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                          {download.install[platform].replace("{version}", release.version)}
                        </p>
                        <a
                          href={url}
                          className="eury-download-platform-btn btn-primary mt-6 w-full justify-center !py-3"
                          download
                        >
                          <Download size={16} />
                          {download.downloadFor.replace(
                            "{platform}",
                            download.platforms[platform],
                          )}
                        </a>
                      </div>
                    </FadeIn>
                  );
                })}
              </div>
            </div>

            <FadeIn>
              <div className="mx-auto max-w-3xl rounded-2xl border border-theme bg-surface/40 p-6 md:p-8">
                <h3 className="font-semibold">{download.requirements.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-muted">
                  {download.requirements.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-accent">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        ) : null}
      </div>
    </section>
  );
}

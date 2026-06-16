"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const roles = [
  {
    company: "Verizon",
    role: "Full Stack Developer",
    years: "2021 — Present",
    note:
      "Spring Boot microservices, RESTful integrations, and a Kubernetes/Helm rollout that made deployments boring in the best way.",
  },
  {
    company: "Nationwide",
    role: "Full Stack Developer",
    years: "2020 — 2021",
    note:
      "An insurance premium engine on Spring MVC and Spring Boot, deployed to GCP, with AngularJS on the front end.",
  },
  {
    company: "Verizon / Infosys",
    role: "Java Developer",
    years: "2020",
    note:
      "Data masking with Java 8 streams, Spring Boot services on Docker and AWS, builds automated through Jenkins.",
  },
  {
    company: "Equifax",
    role: "Java / J2EE Developer",
    years: "2018 — 2020",
    note:
      "SOAP and REST services over consumer credit data, Fortify and OWASP remediation, and a Jenkins CI pipeline from scratch.",
  },
  {
    company: "United Health Group",
    role: "Java Developer",
    years: "2017 — 2018",
    note:
      "JSF on Spring MVC, Spring Batch for scheduled jobs, and AWS deployments wired up with Docker and Jenkins.",
  },
  {
    company: "Geico",
    role: "Java Developer",
    years: "2016 — 2017",
    note:
      "Spring MVC web modules, SOAP and REST services, and a Selenium suite that ran on every Jenkins build.",
  },
];

export default function PortfolioRail() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-62%"]);
  const xSlow = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  return (
    <section ref={sectionRef} className="relative h-[250vh] bg-paper">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-[var(--space-4)] w-full max-w-[var(--content-max)] px-[var(--space-3)]">
          <h2 className="font-display text-2xl leading-tight">
            Six Companies, Two Coasts
          </h2>
        </div>

        <motion.div className="flex gap-[var(--space-3)] px-[var(--space-3)]" style={{ x: xSlow }}>
          {roles.map((item) => (
            <article
              key={item.company}
              className="flex w-[80vw] shrink-0 flex-col gap-[var(--space-2)] border border-ink/10 p-[var(--space-3)] md:w-[28rem]"
            >
              <p className="font-body text-xs uppercase tracking-[0.2em] text-rust">
                {item.years}
              </p>
              <h3 className="font-display text-xl leading-tight">
                {item.company}
              </h3>
              <p className="font-body text-sm uppercase tracking-[0.15em] text-ink-muted">
                {item.role}
              </p>
              <p className="font-body text-base leading-relaxed text-ink-muted">
                {item.note}
              </p>
            </article>
          ))}
        </motion.div>

        <motion.div
          aria-hidden
          className="pointer-events-none absolute bottom-[var(--space-3)] right-[var(--space-3)] font-display text-xl text-ink/10"
          style={{ x }}
        >
          Java — Spring Boot — Microservices — SOA — Spring Boot — Java —
        </motion.div>
      </div>
    </section>
  );
}

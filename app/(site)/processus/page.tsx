import type { Metadata } from "next";
// CTA button for linking to the contact page with consistent styling
import CTAButton from "../_components/CTAButton";
import { Search, PenTool, Layers, Code2, Rocket } from "lucide-react";
// Interactive card that tilts based on mouse position
import TiltedCard from "@/components/ui/TiltedCard";
// Full screen particle background

export const metadata: Metadata = {
  title: "Notre processus • Wave Agency",
  description:
    "Un process clair en 5 étapes pour livrer vite : brief, conception, design, intégration, mise en ligne & suivi.",
};

export default function ProcessPage() {
  // Define the steps of our process. Each step has a number, title and description.
  const steps = [
    {
      n: 1,
      title: "Brief & objectifs",
      description:
        "On clarifie le besoin, la cible et le résultat attendu. Scope, délais et budget sont définis pour partir sur de bonnes bases.",
      icon: Search,
    },
    {
      n: 2,
      title: "Conception & copy",
      description:
        "Nous établissons l’arborescence, les wireframes et les messages clés. L’accent est mis sur le SEO et la conversion.",
      icon: PenTool,
    },
    {
      n: 3,
      title: "Design & animations",
      description:
        "Création d’une UI sur‑mesure et accessible, enrichie de micro‑interactions pour une expérience immersive.",
      icon: Layers,
    },
    {
      n: 4,
      title: "Intégration & QA",
      description:
        "Développement Next.js, optimisation des performances, responsive et tests complets. Mise en place des analytics et évènements.",
      icon: Code2,
    },
    {
      n: 5,
      title: "Mise en ligne & suivi",
      description:
        "Déploiement, configuration Search Console et optimisations continues pour pérenniser votre site.",
      icon: Rocket,
    },
  ];
  return (
    <main className="relative">
      <div className="container relative z-10 py-20">
        {/* Page heading */}
        <h1 className="text-center text-3xl md:text-4xl font-playfair font-bold text-white">
          <span className="italic text-brand-400 text-4xl md:text-5xl">Notre</span>
          &nbsp;<span className="italic">processus</span>
        </h1>
        <p className="mt-3 mx-auto max-w-2xl text-center text-zinc-300 italic">
          Méthode simple et efficace, orientée résultats. Transparence à chaque étape.
        </p>
        {/* Steps grid. Each step is wrapped in a TiltedCard for a 3D hover effect. */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((s) => {
            const number = String(s.n).padStart(2, "0");
            const Icon = s.icon;
            return (
              <TiltedCard key={s.n} className="p-8 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-lg hover:bg-white/[0.06] transition-colors">
                {/* Faint background number for a premium look */}
                <div className="pointer-events-none absolute -top-2 -right-2 md:top-0 md:right-2 text-7xl md:text-8xl font-playfair font-bold text-brand-500/10">
                  {number}
                </div>
                {/* Icon and title */}
                <div className="relative z-10 flex items-center gap-3">
                  {Icon && <Icon className="h-6 w-6 text-brand-400" />}
                  <h3 className="text-lg md:text-xl text-white font-semibold font-poppins">
                    {s.title}
                  </h3>
                </div>
                {/* Description */}
                <p className="relative z-10 mt-3 text-sm md:text-base text-zinc-300 leading-relaxed">
                  {s.description}
                </p>
              </TiltedCard>
            );
          })}
        </div>
        {/* CTA encouraging visitors to get in touch */}
        <div className="mt-12 text-center">
          <CTAButton
            href="/contact"
            className="rounded-2xl bg-white/10 px-6 py-3 text-white hover:bg-white/20"
          >
            Discuter de votre projet
          </CTAButton>
        </div>
      </div>
    </main>
  );
}

import CTAButton from "../_components/CTAButton";

/**
 * The Réalisations page showcases a selection of our favourite projects
 * using a floating gallery. Each card gently bobs up and down thanks
 * to a custom CSS animation defined in globals.css. The images are
 * accompanied by a title and a short description to provide context.
 */
export default function RealisationsPage() {
  // Array of project entries: image source, title and description. These
  // assets reside in /public/realisations and were provided as part of
  // the inspiration photos. Feel free to extend or modify this list.
  const projects = [
    {
      src: "/realisations/img1.jpg",
      title: "Cartes NFC",
      description: "Planches NFC personnalisées pour Google, PayPal, menus et plus encore."
    },
    {
      src: "/realisations/img2.jpg",
      title: "Boutique The One",
      description: "Design d'intérieur et signalétique haut de gamme pour The One Store."
    },
    {
      src: "/realisations/img3.jpg",
      title: "Boutique The One",
      description: "Aménagement retail et merchandising pour optimiser l'expérience client."
    },
    {
      src: "/realisations/img4.jpg",
      title: "Branding Impasto",
      description: "Identité visuelle et supports print pour le restaurant Impasto."
    },
    {
      src: "/realisations/img5.jpg",
      title: "Signalétique Impasto",
      description: "Vitrine et enseigne lumineuse pour mettre en valeur la marque."
    },
  ];
  return (
    <main className="relative">
      {/* Hero with glowing accent */}
      <section className="container relative z-10 py-20 text-center">
        <h1 className="text-3xl md:text-4xl font-playfair font-bold text-white">
          <span className="italic text-brand-400 text-4xl md:text-5xl">Nos</span>
          &nbsp;<span className="italic">réalisations</span>
        </h1>
        <p className="mt-3 mx-auto max-w-2xl text-zinc-300 italic">
          Découvrez quelques‑unes de nos réalisations à travers une galerie animée. Chaque projet
          est unique et met en avant notre savoir‑faire.
        </p>
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-20 -z-10 -translate-x-1/2 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl"
        />
      </section>
      {/* Floating gallery grid */}
      <section className="container relative z-10 mb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((proj, idx) => (
          <div
            key={idx}
            className="animate-float relative overflow-hidden rounded-3xl shadow-lg group"
            style={{ animationDelay: `${idx * 0.5}s` }}
          >
            {/* Background image layer */}
            <img
              src={proj.src}
              alt={proj.title}
              className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Dark overlay for readability */}
            <div className="absolute inset-0 bg-black/30 transition-opacity duration-500 group-hover:bg-black/40" />
            {/* Text content positioned at bottom of the card */}
            <div className="absolute bottom-0 left-0 right-0 p-4 backdrop-blur-sm">
              <h3 className="text-lg font-playfair font-semibold text-white">
                {proj.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-300">
                {proj.description}
              </p>
            </div>
          </div>
        ))}
      </section>
      {/* Call to action encouraging visitors to get in touch */}
      <div className="container relative z-10 mb-16 text-center">
        <CTAButton
          href="/contact"
          className="rounded-2xl bg-white/10 px-6 py-3 text-white hover:bg-white/20"
        >
          Discuter de votre projet
        </CTAButton>
      </div>
    </main>
  );
}

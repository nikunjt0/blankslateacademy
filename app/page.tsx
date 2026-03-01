"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#f5fbff]/95 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-4 md:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center md:h-[72px] md:w-[72px]">
            <Image
              src="/logo/childpaintingGPTTRANSPARENT.png"
              alt="Blank Slate Academy"
              width={72}
              height={72}
              className="h-full w-full object-contain object-center"
            />
          </div>
          <span className="font-serif text-lg font-bold text-[#1a321a] md:text-xl">
            Blank Slate Academy
          </span>
        </a>
        <div className="flex items-center gap-4">
          <a
            href="#philosophy"
            className="hidden text-[#2d482c] transition hover:text-[#577556] sm:block"
          >
            Philosophy
          </a>
          <a
            href="#activities"
            className="hidden text-[#2d482c] transition hover:text-[#577556] sm:block"
          >
            Activities
          </a>
          <a
            href="#contact"
            className="rounded-full bg-[#577556] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#415e40] focus:outline-none focus:ring-2 focus:ring-[#577556] focus:ring-offset-2"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/childrenflyingdrones.png"
          alt="Children flying drones in the playground"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-[#1a321a]/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a321a]/80 via-transparent to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-20 bg-white/30 backdrop-blur-md" />
      <div className="relative flex min-h-screen flex-col justify-end pb-12 pt-20 md:pb-16 md:pt-24">
        <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8">
          <div className="max-w-2xl space-y-6">
            <h1 className="font-serif text-3xl font-bold leading-tight text-white drop-shadow-md md:text-4xl lg:text-5xl">
              Where Every Child Paints Their Own Future
            </h1>
            <p className="text-base leading-relaxed text-white/95 drop-shadow md:text-lg">
              A nurturing childcare center for children aged 3–6 in the Chicago
              suburbs. We blend timeless wisdom with hands-on learning,
              creativity, and cultural connection.
            </p>
            <div className="flex flex-col gap-4 pt-2 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-8 font-medium text-[#1a321a] transition hover:bg-[#d4e8d3] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent"
              >
                Get in Touch
              </a>
              <a
                href="#philosophy"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border-2 border-white px-8 font-medium text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent"
              >
                Our Approach
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhilosophySection() {
  const philosophers = [
    {
      name: "John Locke",
      title: "The Blank Slate",
      desc: "We believe every child arrives as a blank slate—full of potential. Our role is to nurture curiosity and help each child form their own knowledge through experience and exploration.",
      image: "/images/johnlocke.jpg",
    },
    {
      name: "Maria Montessori",
      title: "Sensorial Education",
      desc: "Hands-on learning is at the heart of our approach. Children engage with materials that develop their senses, independence, and natural love of discovery.",
      image: "/images/mariamontessori.jpg",
    },
    {
      name: "Rabindranath Tagore",
      title: "Nature & Socratic Dialogue",
      desc: "We connect children to nature and foster thoughtful questioning. Learning happens in natural settings and through meaningful conversations that spark wonder.",
      image: "/images/rabindranathtagore.jpg",
    },
  ];

  return (
    <section
      id="philosophy"
      className="scroll-mt-20 bg-[#dbeff9] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-[#1a321a] md:text-4xl">
            Rooted in Timeless Wisdom
          </h2>
          <p className="mt-4 text-[#424f58]">
            Our philosophy draws from three great thinkers who shaped how we
            understand childhood, learning, and the world.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6 lg:mt-16">
          {philosophers.map((p, i) => (
            <article
              key={p.name}
              className="group overflow-hidden rounded-[24px] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.06)] transition hover:shadow-lg animate-fade-in-up"
              style={{ animationDelay: `${200 + i * 100}ms` }}
            >
              <div className="relative h-64 overflow-hidden bg-[#eefeee] md:h-72">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-contain object-center transition duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-[#1a321a]">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#577556]">
                  {p.title}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#424f58]">
                  {p.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ActivitiesSection() {
  const activities = [
    {
      title: "Building & Engineering",
      desc: "Blocks, simple machines, and creative construction. Children discover how things work and design their own creations.",
      image: "/images/children_playing_innovatively.jpeg",
      icon: "🔨",
    },
    {
      title: "Dance & Movement",
      desc: "Rhythm, expression, and joy through movement. Dance helps children connect body, mind, and emotion.",
      image: "/images/preschool_dacning.jpg",
      icon: "💃",
    },
    {
      title: "Art & Creativity",
      desc: "Painting, drawing, and mixed media. Every child is an artist—we give them space to explore and create.",
      image: "/images/HOMEPAGE_IMAGE_preschool_raising_hands.jpeg",
      icon: "🎨",
    },
  ];

  return (
    <section id="activities" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-[#1a321a] md:text-4xl">
            Extracurricular Adventures
          </h2>
          <p className="mt-4 text-[#424f58]">
            We focus on activities that spark curiosity, build skills, and let
            every child discover their passions.
          </p>
        </div>
        <div className="mt-12 space-y-12 lg:mt-16">
          {activities.map((a, i) => (
            <div
              key={a.title}
              className={`flex flex-col gap-6 rounded-[24px] bg-[#dbeff9] p-6 animate-fade-in-up md:flex-row md:items-center md:gap-8 lg:p-8 ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
              style={{ animationDelay: `${200 + i * 150}ms` }}
            >
              <div className="relative h-56 flex-shrink-0 overflow-hidden rounded-[16px] md:h-64 md:w-80">
                <Image
                  src={a.image}
                  alt={a.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 320px"
                />
              </div>
              <div className="flex-1">
                <span className="text-3xl">{a.icon}</span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1a321a]">
                  {a.title}
                </h3>
                <p className="mt-3 text-[#424f58]">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CulturalSection() {
  return (
    <section className="bg-[#dbeff9] py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl font-bold text-[#1a321a] md:text-4xl">
              Cultural Connection
            </h2>
            <p className="mt-4 text-[#424f58]">
              Every weekend, we celebrate the diversity of our world. Children
              explore languages, traditions, stories, and people from around the
              globe—building curiosity, empathy, and a sense of belonging.
            </p>
            <ul className="mt-6 space-y-3 text-[#424f58]">
              <li className="flex items-center gap-2">
                <span className="text-[#577556]">✓</span>
                Cultural activities every weekend
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#577556]">✓</span>
                Language exploration and basic phrases
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#577556]">✓</span>
                Learning about people and places around the world
              </li>
            </ul>
          </div>
          <div className="relative h-72 overflow-hidden rounded-[24px] md:h-80">
            <Image
              src="/images/preschool_culture.webp"
              alt="Cultural activities and diversity"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ComingSoonSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        <div className="rounded-[24px] bg-[#1a321a] px-8 py-12 text-center md:px-16 md:py-16">
          <h2 className="font-serif text-2xl font-bold text-white md:text-3xl lg:text-4xl">
            Coming Soon to the Chicago Suburbs
          </h2>
          <p className="mt-4 text-xl font-semibold text-[#d4e8d3] md:text-2xl">
            2026
          </p>
          <p className="mx-auto mt-6 max-w-xl text-[#a9c3a8]">
            We are preparing to open our doors. Join our community and be among
            the first to know when enrollment begins.
          </p>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 bg-[#dbeff9] pt-16 pb-10 md:pt-24 md:pb-12">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-serif text-3xl font-bold text-[#1a321a] md:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-4 text-[#424f58]">
            Have questions or want to learn more? We would love to hear from you.
          </p>
          <a
            href="mailto:blankslateacademy@gmail.com"
            className="mt-8 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#577556] px-8 py-3 font-medium text-white transition hover:bg-[#415e40] focus:outline-none focus:ring-2 focus:ring-[#577556] focus:ring-offset-2"
          >
            blankslateacademy@gmail.com
          </a>
          <p className="mt-8 text-sm text-[#58656f]">
            We typically respond within 1–2 business days.
          </p>
          <div className="mt-6 flex justify-center">
            <Image
              src="/logo/childpaintingGPTTRANSPARENT.png"
              alt="Blank Slate Academy"
              width={200}
              height={200}
              className="h-32 w-32 object-contain md:h-40 md:w-40"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#a9c3a8]/30 bg-[#f5fbff] py-8">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <Image
              src="/logo/childpaintingGPTTRANSPARENT.png"
              alt="Blank Slate Academy"
              width={32}
              height={32}
            />
            <span className="font-serif font-semibold text-[#1a321a]">
              Blank Slate Academy
            </span>
          </div>
          <p className="text-center text-sm text-[#58656f] md:text-right">
            Childcare center for ages 3–6 • Coming to Chicago Suburbs in 2026
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5fbff]">
      <Navbar />
      <main>
        <HeroSection />
        <PhilosophySection />
        <ActivitiesSection />
        <CulturalSection />
        <ComingSoonSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

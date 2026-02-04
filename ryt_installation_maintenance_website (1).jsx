import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap, Lightbulb, Music, Wrench, Phone } from "lucide-react";

export default function RYTWebsite() {
  return (
    <div className="min-h-screen bg-[#f9fbff] text-gray-900">

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center px-6 text-center bg-gradient-to-br from-white via-cyan-50 to-blue-100">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <img
            src="/assets/ryt-logo.png"
            alt="RYT Installation & Maintenance"
            className="w-52 md:w-60 mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          />

          <p className="uppercase tracking-widest text-cyan-700 font-semibold mb-6">
            Installation & Maintenance Made Easy
          </p>

          <p className="text-lg text-gray-600 mb-10">
            We simplify intelligent lighting installation s for clubs, auditoriums, and studios.
            
            Affordable annual maintenance for existing systems.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button className="rounded-full px-10 py-6 text-white bg-cyan-600 hover:bg-cyan-500">
              Get Free Consultation
            </Button>
            <a
              href="https://wa.me/919820337300"
              target="_blank"
              className="inline-flex items-center justify-center rounded-full px-10 py-6 bg-white text-cyan-700 font-semibold border"
            >
              <Phone className="mr-2" size={18} /> WhatsApp Us
            </a>
          </div>
        </motion.div>
      </section>

      {/* SEO SECTION */}
      <section className="px-10 py-24 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6"> Lighting Installation in Mumbai & Pan‑India</h2>
          <p className="text-gray-600">
            RYT provides intelligent lighting installation and maintenance services for clubs,
            auditoriums, and studios across Mumbai and India. From new installations to AMC for
            existing lighting systems, we make the process simple, organised, and performance‑driven.
          </p>
        </div>
      </section>

      {/* PROBLEM / SOLUTION */}
      <section className="px-10 py-24 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">WHY US ? We Fix a Broken Process</h2>
          <p className="text-gray-600">
            Intelligent lighting installation is unorganised, complex, and hard to maintain.
            
            RYT brings structure, clarity, and performance-driven execution — making installation
            and maintenance simple, reliable, and cost-effective.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-10 py-24 bg-cyan-50">
        <h2 className="text-3xl font-semibold mb-14 text-center">What We Do</h2>
        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[{
            title: "Clubs",
            icon: Zap,
            text: "High-impact intelligent lighting built for nightlife energy and performance."
          },{
            title: "Auditoriums",
            icon: Lightbulb,
            text: "Professional-grade lighting for theatres, shows, and large venues."
          },{
            title: "Studios",
            icon: Music,
            text: "DMX-controlled systems for creators, rehearsals, and production spaces."
          },{
            title: "Maintenance",
            icon: Wrench,
            text: "Low-cost AMC and support for venues with existing lighting systems."
          }].map((item, i) => (
            <motion.div key={i} whileHover={{ y: -10 }}>
              <Card className="rounded-2xl border shadow-sm hover:shadow-md transition bg-white">
                <CardContent className="p-6">
                  <item.icon className="text-cyan-600 mb-4" size={28} />
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.text}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PREVIOUS WORK GALLERY */}
      <section className="px-10 py-24 bg-white">
        <h2 className="text-3xl font-semibold mb-4 text-center">Our Previous Work</h2>
        <p className="text-center text-gray-600 mb-12">
          Real installations across clubs, auditoriums, and studios
        </p>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            "club-1.jpg",
            "club-2.jpg",
            "auditorium-1.jpg",
            "studio-1.jpg",
            "club-3.jpg",
            "studio-2.jpg",
            "ba855815-8153-41fe-aeef-949e7898cd1c.png"
          ].map((i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="group relative rounded-2xl overflow-hidden shadow-md bg-gray-100"
            >
              <img
                src={`/assets/gallery/${i}`}
                alt={`RYT Installation ${i}`}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end">
                <div className="p-4 text-white text-sm">
                  Intelligent Lighting Installation · RYT
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-10 py-24 bg-white">
        <h2 className="text-3xl font-semibold mb-12 text-center">How It Works</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-10 text-center">
          <div>
            <h4 className="text-cyan-700 font-semibold mb-2">Assess</h4>
            <p className="text-sm text-gray-600">We study your space, usage, and existing setup.</p>
          </div>
          <div>
            <h4 className="text-cyan-700 font-semibold mb-2">Install / Upgrade</h4>
            <p className="text-sm text-gray-600">Clean installation or integration with current lights.</p>
          </div>
          <div>
            <h4 className="text-cyan-700 font-semibold mb-2">Maintain</h4>
            <p className="text-sm text-gray-600">Scheduled servicing, tuning, and fast support.</p>
          </div>
        </div>
      </section>

      {/* LOCATION / TRUST */}
      <section className="px-10 py-24 bg-cyan-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">Serving Mumbai & Pan‑India</h2>
          <p className="text-gray-600 mb-8">
            Trusted by clubs and venues for reliable installation and long‑term maintenance.
          </p>
          <div className="rounded-2xl overflow-hidden shadow">
            <iframe
              title="RYT Location"
              src="https://maps.google.com/maps?q=Mumbai&t=&z=11&ie=UTF8&iwloc=&output=embed"
              className="w-full h-64 border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-cyan-600 to-blue-600 px-10 py-24 text-center text-white">
        <h2 className="text-3xl font-semibold mb-4">Let’s Simplify Your Lighting</h2>
        <p className="text-cyan-100 mb-8 max-w-xl mx-auto">
          Whether it’s a new installation or maintaining existing lights — RYT has you covered.
        </p>
        <form className="max-w-md mx-auto grid gap-4">
          <input className="p-3 rounded-lg text-gray-900" placeholder="Your Name" />
          <input className="p-3 rounded-lg text-gray-900" placeholder="Phone / WhatsApp" />
          <input className="p-3 rounded-lg text-gray-900" placeholder="City" />
          <Button className="rounded-full bg-white text-cyan-700 hover:bg-cyan-50">
            Request Callback
          </Button>
        </form>
      </section>

      {/* STICKY WHATSAPP CTA */}
      <a
        href="https://wa.me/919820337300"
        target="_blank"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-green-500 px-5 py-3 text-white shadow-lg hover:bg-green-600"
      >
        <Phone size={18} /> WhatsApp Us
      </a>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-500 text-sm bg-white">
        <img src="/assets/ryt-logo.png" alt="RYT" className="h-8 mx-auto mb-4 opacity-80" />
        © 2026 RYT · Installation & Maintenance · Pan-India · Call / WhatsApp: +91 98203 37300
      </footer>
    </div>
  );
}

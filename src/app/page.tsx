"use client";

import { useState } from "react";

export default function Home() {
  const year = new Date().getFullYear();
  const [form, setForm] = useState({ nombre: "", email: "", empresa: "", tamano: "1-10", mensaje: "" });

  return (
    <div className="antialiased text-slate-800">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="font-semibold text-sky-600 text-lg">Tu Agencia</a>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#beneficios" className="hover:text-sky-600">Beneficios</a>
            <a href="#proceso" className="hover:text-sky-600">Cómo trabajamos</a>
            <a href="#precios" className="hover:text-sky-600">Packs</a>
            <a href="#contacto" className="hover:text-sky-600">Contacto</a>
          </nav>
          <a href="#contacto" className="inline-flex items-center rounded-2xl px-4 py-2 text-sm font-semibold bg-sky-600 text-white hover:bg-sky-700 shadow">Solicita una demo</a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">Digitalizamos tu empresa con las mejores herramientas SaaS</h1>
            <p className="mt-4 text-lg text-slate-600">Puesta en marcha, formación y soporte para equipos que quieren crecer sin complicaciones. Especialistas en CRM, comunicación interna, email marketing, facturación y automatización.</p>
            <div className="mt-8 flex gap-3">
              <a href="#precios" className="rounded-2xl px-6 py-3 bg-sky-600 text-white font-semibold hover:bg-sky-700 shadow">Ver packs</a>
              <a href="#contacto" className="rounded-2xl px-6 py-3 bg-white text-sky-700 font-semibold ring-1 ring-sky-200 hover:ring-sky-300">Hablar con ventas</a>
            </div>
            <p className="mt-6 text-sm text-slate-500">Stack recomendado: Zoho/Pipedrive · Slack/Google Chat · Brevo/Moosend · Quaderno · Google Workspace · Make</p>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section id="beneficios" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Beneficios clave</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[{
              title: "Ahorra tiempo",
              desc: "Automatiza tareas repetitivas y elimina el caos de las hojas de cálculo."
            }, {
              title: "Escala con orden",
              desc: "Procesos y datos centralizados para crecer sin fricción."
            }, {
              title: "Soporte cercano",
              desc: "Acompañamiento continuo y formación a tu equipo."
            }].map((b, i) => (
              <div key={i} className="rounded-3xl border p-6 shadow-sm">
                <div className="text-xl font-semibold">{b.title}</div>
                <p className="mt-2 text-slate-600">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packs */}
      <section id="precios" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Packs</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[{
              name: "Starter",
              desc: "Setup + 1 mes de soporte",
              price: "990 €"
            }, {
              name: "Pro",
              desc: "Setup + formación + 6 meses de soporte",
              price: "2.950 €"
            }, {
              name: "Enterprise",
              desc: "Setup + formación + soporte 12 meses",
              price: "4.950 €"
            }].map((p, i) => (
              <div key={i} className="rounded-3xl border p-8 shadow-sm">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 text-slate-600">{p.desc}</p>
                <div className="mt-6 text-3xl font-extrabold">{p.price}</div>
                <a href="#contacto" className="mt-8 inline-flex justify-center rounded-2xl px-4 py-2 bg-sky-600 text-white font-semibold hover:bg-sky-700">Quiero este pack</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border p-8 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-bold">Reserva una demo gratis</h2>
            <form className="mt-8 grid gap-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-4">
                <input placeholder="Nombre" className="rounded-xl border px-4 py-2" />
                <input placeholder="Email" type="email" className="rounded-xl border px-4 py-2" />
              </div>
              <input placeholder="Empresa" className="rounded-xl border px-4 py-2" />
              <textarea placeholder="¿Qué necesitas?" className="rounded-xl border px-4 py-2" rows={4}></textarea>
              <button type="submit" className="rounded-2xl px-6 py-3 bg-sky-600 text-white font-semibold hover:bg-sky-700">Enviar</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">© {year} Tu Agencia. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

<div class="bg-sky-500 text-white p-4 rounded">Hola Tailwind</div>
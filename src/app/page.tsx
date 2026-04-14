"use client";
import { useState } from "react";

function Nav() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#1a365d]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#c53030] rounded-full flex items-center justify-center text-white font-extrabold text-sm">BJP</div>
          <span className="text-white font-bold text-lg hidden sm:block">BJP Sport Club</span>
        </div>
        <div className="flex items-center gap-6 text-white text-sm font-medium">
          <a href="#about" className="hover:text-[#d69e2e] transition hidden md:block">About</a>
          <a href="#program" className="hover:text-[#d69e2e] transition hidden md:block">Program</a>
          <a href="#sponsor" className="hover:text-[#d69e2e] transition hidden md:block">Sponsor</a>
          <a href="#contact" className="btn-primary !py-2 !px-5 text-sm">Become a Sponsor</a>
          <a href="/br" className="text-gray-300 hover:text-white transition text-xs border border-gray-500 px-3 py-1 rounded">PT-BR</a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a365d] via-[#2a4a7f] to-[#1a365d] overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#c53030] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#d69e2e] rounded-full blur-3xl" />
      </div>
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <div className="inline-block bg-[#c53030] text-white text-sm font-semibold px-4 py-1 rounded-full mb-6">
          Since 2001 &mdash; Bom Jesus dos Perdoes, SP, Brazil
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
          Transforming Lives<br />
          <span className="text-[#d69e2e]">Through Sport</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          For 25 years, BJP Sport Club has been changing the future of vulnerable children and youth through soccer, education, and opportunity.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#sponsor" className="btn-primary text-lg">Become a Sponsor</a>
          <a href="#program" className="btn-secondary text-lg">Learn More</a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

function Impact() {
  const stats = [
    { number: "120", label: "Students Currently Enrolled" },
    { number: "25", label: "Years of Impact" },
    { number: "8-20", label: "Age Range Served" },
    { number: "2001", label: "Founded" },
  ];
  return (
    <section className="bg-[#c53030] py-16">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="stat-number">{s.number}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a365d] mb-6">Why We Exist</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            In the communities surrounding Bom Jesus dos Perdoes, young people face enormous challenges: poverty, lack of access to education, exposure to drugs and violence.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            <strong>Sport keeps them off the streets.</strong> It gives them discipline, self-esteem, and a path forward. BJP Sport Club provides not just soccer training, but a complete support system.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            Qualified athletes receive <strong>free room and board, daily meals, and education</strong> &mdash; everything they need to focus on developing their talent and building their future.
          </p>
        </div>
        <div className="bg-gradient-to-br from-[#1a365d] to-[#2a4a7f] rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-6">Our Purpose</h3>
          <ul className="space-y-4">
            {["Discipline & Character", "Self-Esteem & Confidence", "Education & Academic Support", "Social Inclusion", "Quality of Life", "Athletic Development"].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="w-2 h-2 bg-[#d69e2e] rounded-full flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Program() {
  const features = [
    { icon: "\u26BD", title: "Professional Soccer Training", desc: "Full-time coaching from experienced professionals, preparing athletes for competitive leagues and potential club recruitment." },
    { icon: "\uD83C\uDF93", title: "Education Program", desc: "Academic tutoring and support to ensure every athlete stays in school and builds a future beyond the pitch." },
    { icon: "\uD83C\uDFE0", title: "Room & Board", desc: "Free housing for qualified athletes from outside the area, providing a safe and stable living environment." },
    { icon: "\uD83C\uDF74", title: "Daily Meals", desc: "Nutritious meals every day, because proper nutrition is the foundation of athletic performance and growth." },
  ];
  return (
    <section id="program" className="section-padding bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a365d] mb-4">What We Provide</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A complete development program for young athletes from underserved communities.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((f) => (
            <div key={f.title} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition border border-gray-100">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold text-[#1a365d] mb-3">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sponsorship() {
  const tiers = [
    { name: "Title", amount: "$50,000", color: "bg-[#d69e2e]", benefits: ["Primary logo on all jerseys", "4x social media mentions/month", "Named in annual impact report", "Annual site visit & field day", "Full program naming rights", "Quarterly newsletter feature", "Press release announcement"] },
    { name: "Gold", amount: "$25,000", color: "bg-[#c53030]", benefits: ["Secondary logo on jerseys", "2x social media mentions/month", "Named in annual impact report", "Annual site visit & field day", "Quarterly newsletter feature", "Press release announcement", "Certificate of impact"] },
    { name: "Silver", amount: "$12,000", color: "bg-[#4a5568]", benefits: ["1x social media mention/month", "Listed in annual impact report", "Annual newsletter feature", "Certificate of impact"] },
    { name: "Bronze", amount: "$5,000", color: "bg-[#8B6914]", benefits: ["1x social media mention/quarter", "Listed in annual impact report", "Certificate of impact"] },
  ];
  return (
    <section id="sponsor" className="section-padding bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a365d] mb-4">Sponsorship Tiers</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Partner with BJP Sport Club and make a lasting impact on young lives. Every sponsorship directly supports athletes with training, education, room, board, and meals.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((t) => (
            <div key={t.name} className="rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition">
              <div className={`${t.color} py-6 text-center text-white`}>
                <div className="text-sm font-semibold uppercase tracking-wider">{t.name} Sponsor</div>
                <div className="text-3xl font-extrabold mt-1">{t.amount}</div>
                <div className="text-xs opacity-80">per year</div>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  {t.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="#contact" className="btn-primary text-lg">Get in Touch</a>
        </div>
      </div>
    </section>
  );
}

function Budget() {
  const items = [
    { item: "Coaching Staff (2 full-time)", monthly: "$3,500", annual: "$42,000" },
    { item: "Academic Tutors (2 part-time)", monthly: "$2,000", annual: "$24,000" },
    { item: "Facility Rental / Field Fees", monthly: "$1,500", annual: "$18,000" },
    { item: "Equipment & Training Gear", monthly: "$800", annual: "$9,600" },
    { item: "Transportation", monthly: "$600", annual: "$7,200" },
    { item: "Meals & Nutrition", monthly: "$700", annual: "$8,400" },
    { item: "Administrative", monthly: "$500", annual: "$6,000" },
    { item: "Monitoring & Evaluation", monthly: "$400", annual: "$4,800" },
    { item: "Contingency (10%)", monthly: "$1,000", annual: "$12,000" },
  ];
  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a365d] mb-4 text-center">Budget Transparency</h2>
        <p className="text-gray-600 text-center mb-10 text-lg">Every dollar goes directly to supporting our athletes.</p>
        <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
          <table className="w-full">
            <thead className="bg-[#1a365d] text-white">
              <tr>
                <th className="text-left py-3 px-6 font-semibold">Budget Line</th>
                <th className="text-right py-3 px-6 font-semibold hidden sm:table-cell">Monthly</th>
                <th className="text-right py-3 px-6 font-semibold">Annual</th>
              </tr>
            </thead>
            <tbody>
              {items.map((row, i) => (
                <tr key={row.item} className={i % 2 ? "bg-gray-50" : ""}>
                  <td className="py-3 px-6 text-gray-700">{row.item}</td>
                  <td className="py-3 px-6 text-right text-gray-600 hidden sm:table-cell">{row.monthly}</td>
                  <td className="py-3 px-6 text-right text-gray-700 font-medium">{row.annual}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-[#c53030] text-white font-bold">
              <tr>
                <td className="py-3 px-6">TOTAL</td>
                <td className="py-3 px-6 text-right hidden sm:table-cell">$12,000</td>
                <td className="py-3 px-6 text-right">$144,000</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="section-padding bg-[#1a365d]">
      <div className="max-w-4xl mx-auto text-center">
        <svg className="w-12 h-12 text-[#d69e2e] mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
        <blockquote className="text-xl md:text-2xl text-white leading-relaxed italic mb-6">
          &ldquo;As a mother of an athlete in the project, I can say from the heart: this work saves dreams every day. My son Arthur is one of them.&rdquo;
        </blockquote>
        <div className="text-[#d69e2e] font-semibold">Parent Testimonial</div>
        <div className="text-gray-400 text-sm">BJP Sport Club Family</div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a365d] mb-4">Get in Touch</h2>
          <p className="text-gray-600 text-lg">Ready to make a difference? Contact us to discuss sponsorship opportunities.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                <div className="text-4xl mb-4">&#10003;</div>
                <h3 className="text-xl font-bold text-green-800 mb-2">Thank You!</h3>
                <p className="text-green-700">We&apos;ll be in touch within 48 hours.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <input type="text" placeholder="Your Name" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a365d] focus:border-transparent outline-none" />
                <input type="email" placeholder="Email Address" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a365d] focus:border-transparent outline-none" />
                <input type="text" placeholder="Company / Organization" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a365d] focus:border-transparent outline-none" />
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a365d] focus:border-transparent outline-none text-gray-500">
                  <option>Sponsorship Tier Interest</option>
                  <option>Title Sponsor - $50,000/yr</option>
                  <option>Gold Sponsor - $25,000/yr</option>
                  <option>Silver Sponsor - $12,000/yr</option>
                  <option>Bronze Sponsor - $5,000/yr</option>
                  <option>Other / General Inquiry</option>
                </select>
                <textarea placeholder="Your Message" rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a365d] focus:border-transparent outline-none" />
                <button type="submit" className="btn-primary w-full text-lg">Send Message</button>
              </form>
            )}
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-[#1a365d] mb-2">Email</h3>
              <a href="mailto:bjpsportclub@gmail.com" className="text-[#c53030] hover:underline">bjpsportclub@gmail.com</a>
            </div>
            <div>
              <h3 className="font-bold text-[#1a365d] mb-2">Phone / WhatsApp</h3>
              <a href="tel:+5519994280102" className="text-[#c53030] hover:underline">+55 (19) 99428-0102</a>
            </div>
            <div>
              <h3 className="font-bold text-[#1a365d] mb-2">Instagram</h3>
              <a href="https://www.instagram.com/bjpsportclub" target="_blank" rel="noopener noreferrer" className="text-[#c53030] hover:underline">@bjpsportclub</a>
            </div>
            <div>
              <h3 className="font-bold text-[#1a365d] mb-2">Location</h3>
              <p className="text-gray-600">Bom Jesus dos Perdoes, SP<br />Brazil</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <h3 className="font-bold text-[#1a365d] mb-2">Tax Benefits</h3>
              <p className="text-gray-600 text-sm">
                Donations may be tax-deductible. Brazilian companies can redirect up to 4% of corporate tax through Lei de Incentivo ao Esporte. Contact us for details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f1f38] text-gray-400 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#c53030] rounded-full flex items-center justify-center text-white font-bold text-xs">BJP</div>
          <span className="text-white font-semibold">BJP Sport Club</span>
        </div>
        <p className="text-sm text-center">&ldquo;Opportunity changes destinies. Sport saves lives.&rdquo;</p>
        <div className="flex gap-4">
          <a href="https://www.instagram.com/bjpsportclub" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Instagram</a>
          <a href="/br" className="hover:text-white transition">Portugues</a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Impact />
      <About />
      <Program />
      <Sponsorship />
      <Budget />
      <Testimonial />
      <Contact />
      <Footer />
    </main>
  );
}

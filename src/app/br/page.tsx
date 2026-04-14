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
          <a href="#sobre" className="hover:text-[#d69e2e] transition hidden md:block">Sobre</a>
          <a href="#programa" className="hover:text-[#d69e2e] transition hidden md:block">Programa</a>
          <a href="#incentivo" className="hover:text-[#d69e2e] transition hidden md:block">Lei de Incentivo</a>
          <a href="#contato" className="btn-primary !py-2 !px-5 text-sm">Seja Parceiro</a>
          <a href="/" className="text-gray-300 hover:text-white transition text-xs border border-gray-500 px-3 py-1 rounded">EN</a>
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
          Desde 2001 &mdash; Bom Jesus dos Perdoes, SP
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
          Transformando Vidas<br />
          <span className="text-[#d69e2e]">Atraves do Esporte</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Ha 25 anos mudando o futuro de criancas e jovens em vulnerabilidade atraves do futebol, educacao e oportunidade.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#incentivo" className="btn-primary text-lg">Apoie Sem Custo</a>
          <a href="#programa" className="btn-secondary text-lg">Saiba Mais</a>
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
    { number: "120", label: "Alunos Atendidos" },
    { number: "25", label: "Anos de Impacto" },
    { number: "8-20", label: "Faixa Etaria" },
    { number: "2001", label: "Fundado" },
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

function Sobre() {
  return (
    <section id="sobre" className="section-padding bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a365d] mb-6">Por Que Existimos</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            Nas comunidades ao redor de Bom Jesus dos Perdoes, jovens enfrentam desafios enormes: pobreza, falta de acesso a educacao, exposicao as drogas e a violencia.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            <strong>O esporte afasta das ruas, das drogas e da violencia.</strong> Oferece disciplina, autoestima e um caminho. O BJP Sport Club oferece nao apenas treinamento de futebol, mas um sistema completo de apoio.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            Atletas qualificados recebem <strong>alojamento gratuito, refeicoes diarias e educacao</strong> &mdash; tudo que precisam para desenvolver seu talento e construir seu futuro.
          </p>
        </div>
        <div className="bg-gradient-to-br from-[#1a365d] to-[#2a4a7f] rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-6">Nosso Proposito</h3>
          <ul className="space-y-4">
            {["Disciplina e Carater", "Autoestima e Confianca", "Educacao e Apoio Academico", "Inclusao Social", "Qualidade de Vida", "Desenvolvimento Atletico"].map((item) => (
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

function Programa() {
  const features = [
    { icon: "\u26BD", title: "Treinamento Profissional", desc: "Treinamento em tempo integral com profissionais experientes, preparando atletas para ligas competitivas e recrutamento por clubes." },
    { icon: "\uD83C\uDF93", title: "Programa Educacional", desc: "Tutoria e apoio academico para garantir que cada atleta permaneca na escola e construa um futuro alem do campo." },
    { icon: "\uD83C\uDFE0", title: "Alojamento e Moradia", desc: "Moradia gratuita para atletas qualificados, proporcionando um ambiente de vida seguro e estavel." },
    { icon: "\uD83C\uDF74", title: "Refeicoes Diarias", desc: "Refeicoes nutritivas todos os dias, porque a nutricao adequada e a base do desempenho atletico e do crescimento." },
  ];
  return (
    <section id="programa" className="section-padding bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a365d] mb-4">O Que Oferecemos</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Um programa completo de desenvolvimento para jovens atletas de comunidades carentes.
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

function LeiDeIncentivo() {
  return (
    <section id="incentivo" className="section-padding bg-[#1a365d]">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block bg-[#d69e2e] text-[#1a365d] text-sm font-bold px-4 py-1 rounded-full mb-6">
          CUSTO ZERO PARA SUA EMPRESA
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">Lei de Incentivo ao Esporte</h2>
        <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
          Sua empresa pode apoiar o BJP Sport Club <strong className="text-white">sem gastar nada a mais</strong>. Basta redirecionar parte do imposto que ja paga para transformar vidas.
        </p>
        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <div className="bg-white/10 backdrop-blur rounded-xl p-8 border border-white/20">
            <div className="text-5xl font-extrabold text-[#d69e2e] mb-2">4%</div>
            <div className="text-white font-bold text-lg mb-2">Pessoa Juridica</div>
            <p className="text-gray-300 text-sm">Empresas podem destinar ate 4% do Imposto de Renda devido para projetos esportivos aprovados.</p>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-8 border border-white/20">
            <div className="text-5xl font-extrabold text-[#d69e2e] mb-2">7%</div>
            <div className="text-white font-bold text-lg mb-2">Pessoa Fisica</div>
            <p className="text-gray-300 text-sm">Individuos podem destinar ate 7% do Imposto de Renda devido para apoiar nossos atletas.</p>
          </div>
        </div>
        <div className="bg-white/5 rounded-xl p-6 border border-white/10 text-left max-w-xl mx-auto mb-8">
          <h3 className="text-white font-bold mb-3">Como Funciona:</h3>
          <ol className="text-gray-300 space-y-2 text-sm list-decimal list-inside">
            <li>Sua empresa calcula o IR devido</li>
            <li>Destina ate 4% para o projeto BJP Sport Club</li>
            <li>O valor e deduzido diretamente do imposto</li>
            <li>Voce recebe relatorio de impacto e visibilidade da marca</li>
          </ol>
        </div>
        <a href="#contato" className="btn-primary text-lg">Quero Apoiar</a>
      </div>
    </section>
  );
}

function Parceria() {
  const tiers = [
    { name: "Titulo", amount: "R$ 250.000", color: "bg-[#d69e2e]", benefits: ["Logo principal em todos os uniformes", "4x mencoes nas redes sociais/mes", "Relatorio anual de impacto nomeado", "Visita anual ao projeto", "Direitos de naming do programa", "Comunicado de imprensa"] },
    { name: "Ouro", amount: "R$ 125.000", color: "bg-[#c53030]", benefits: ["Logo secundario nos uniformes", "2x mencoes nas redes sociais/mes", "Relatorio anual de impacto nomeado", "Visita anual ao projeto", "Newsletter trimestral", "Certificado de impacto"] },
    { name: "Prata", amount: "R$ 60.000", color: "bg-[#4a5568]", benefits: ["1x mencao nas redes sociais/mes", "Listado no relatorio anual", "Newsletter anual", "Certificado de impacto"] },
    { name: "Bronze", amount: "R$ 25.000", color: "bg-[#8B6914]", benefits: ["1x mencao nas redes sociais/trimestre", "Listado no relatorio anual", "Certificado de impacto"] },
  ];
  return (
    <section id="parceria" className="section-padding bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a365d] mb-4">Niveis de Parceria</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Seja parceiro do BJP Sport Club e faca um impacto duradouro na vida de jovens atletas.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((t) => (
            <div key={t.name} className="rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition">
              <div className={`${t.color} py-6 text-center text-white`}>
                <div className="text-sm font-semibold uppercase tracking-wider">Parceiro {t.name}</div>
                <div className="text-2xl font-extrabold mt-1">{t.amount}</div>
                <div className="text-xs opacity-80">por ano</div>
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
      </div>
    </section>
  );
}

function Depoimento() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <svg className="w-12 h-12 text-[#d69e2e] mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
        <blockquote className="text-xl md:text-2xl text-[#1a365d] leading-relaxed italic mb-6">
          &ldquo;Como mae de um atleta do projeto, posso dizer com o coracao: esse trabalho salva sonhos todos os dias. Meu filho Arthur e um deles.&rdquo;
        </blockquote>
        <div className="text-[#c53030] font-semibold">Depoimento de Mae</div>
        <div className="text-gray-400 text-sm">Familia BJP Sport Club</div>
      </div>
    </section>
  );
}

function Contato() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="contato" className="section-padding bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a365d] mb-4">Entre em Contato</h2>
          <p className="text-gray-600 text-lg">Pronto para fazer a diferenca? Fale conosco sobre oportunidades de parceria.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                <div className="text-4xl mb-4">&#10003;</div>
                <h3 className="text-xl font-bold text-green-800 mb-2">Obrigado!</h3>
                <p className="text-green-700">Entraremos em contato em ate 48 horas.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <input type="text" placeholder="Seu Nome" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a365d] focus:border-transparent outline-none" />
                <input type="email" placeholder="Email" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a365d] focus:border-transparent outline-none" />
                <input type="text" placeholder="Empresa / Organizacao" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a365d] focus:border-transparent outline-none" />
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a365d] focus:border-transparent outline-none text-gray-500">
                  <option>Nivel de Parceria</option>
                  <option>Parceiro Titulo - R$ 250.000/ano</option>
                  <option>Parceiro Ouro - R$ 125.000/ano</option>
                  <option>Parceiro Prata - R$ 60.000/ano</option>
                  <option>Parceiro Bronze - R$ 25.000/ano</option>
                  <option>Lei de Incentivo ao Esporte</option>
                  <option>Outro</option>
                </select>
                <textarea placeholder="Sua Mensagem" rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1a365d] focus:border-transparent outline-none" />
                <button type="submit" className="btn-primary w-full text-lg">Enviar Mensagem</button>
              </form>
            )}
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-[#1a365d] mb-2">Email</h3>
              <a href="mailto:bjpsportclub@gmail.com" className="text-[#c53030] hover:underline">bjpsportclub@gmail.com</a>
            </div>
            <div>
              <h3 className="font-bold text-[#1a365d] mb-2">WhatsApp</h3>
              <a href="https://wa.me/5519994280102" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                (19) 99428-0102
              </a>
            </div>
            <div>
              <h3 className="font-bold text-[#1a365d] mb-2">Instagram</h3>
              <a href="https://www.instagram.com/bjpsportclub" target="_blank" rel="noopener noreferrer" className="text-[#c53030] hover:underline">@bjpsportclub</a>
            </div>
            <div>
              <h3 className="font-bold text-[#1a365d] mb-2">Localizacao</h3>
              <p className="text-gray-600">Bom Jesus dos Perdoes, SP<br />Brasil</p>
            </div>
            <div className="bg-green-50 rounded-xl p-6 border border-green-200">
              <h3 className="font-bold text-green-800 mb-2">Lei de Incentivo ao Esporte</h3>
              <p className="text-green-700 text-sm">
                Apoie sem custo! Empresas podem redirecionar ate 4% do IR e pessoas fisicas ate 7%. Entre em contato para saber como participar.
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
        <p className="text-sm text-center">&ldquo;Oportunidade muda destinos. O esporte salva vidas.&rdquo;</p>
        <div className="flex gap-4">
          <a href="https://www.instagram.com/bjpsportclub" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Instagram</a>
          <a href="/" className="hover:text-white transition">English</a>
        </div>
      </div>
    </footer>
  );
}

export default function BrazilPage() {
  return (
    <html lang="pt-BR">
      <body>
        <main>
          <Nav />
          <Hero />
          <Impact />
          <Sobre />
          <Programa />
          <LeiDeIncentivo />
          <Parceria />
          <Depoimento />
          <Contato />
          <Footer />
        </main>
      </body>
    </html>
  );
}

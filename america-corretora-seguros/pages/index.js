import Head from 'next/head'
import Image from 'next/image'
import PartnerCarousel from '../components/PartnerCarousel'

export default function Home() {
  const phone = '+5561984018129'; // WhatsApp 24h

  return (
    <>
      <Head>
        <title>America Corretora de Seguros — Sua Proteção Não Tira Férias</title>
        <meta name="description" content="America Corretora de Seguros - proteção 24h para você e sua família." />
      </Head>

      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center text-white font-bold">AC</div>
            <div>
              <div className="text-primary font-semibold">America Corretora</div>
              <div className="text-xs text-gray-500">Sua Proteção Não Tira Férias</div>
            </div>
          </div>
          <nav className="flex items-center gap-6">
            <a className="text-sm text-gray-700" href="#">Home</a>
            <a className="text-sm text-gray-700" href="#">Seguros</a>
            <a className="text-sm text-gray-700" href="#">Consórcios</a>
            <a className="text-sm text-gray-700" href="#">Planos de Saúde</a>
            <a className="text-sm text-gray-700" href="#">Suporte 24h</a>
            <a className="text-sm text-gray-700" href="#">Contato</a>
            <a href={"https://wa.me/5561984018129"} className="ml-4 inline-block bg-cta text-white px-4 py-2 rounded-lg">WhatsApp 24h</a>
          </nav>
        </div>
      </header>

      <main className="bg-graysoft min-h-screen">
        {/* HERO */}
        <section className="bg-gradient-to-b from-primary to-[#0d3a58] text-white">
          <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Proteção completa, 24 horas por dia.</h1>
              <p className="mt-4 text-lg text-gray-100">Sua Proteção Não Tira Férias — Atendimento e acompanhamento durante e após o contrato.</p>

              <ul className="mt-6 space-y-2">
                <li>✔ Atendimento 24h</li>
                <li>✔ Parceiros líderes (Bradesco, Porto Seguro, Tokio Marine...)</li>
                <li>✔ Processos claros e sem surpresas</li>
              </ul>
            </div>

            <div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-primary">Cotação Rápida</h3>
                <form className="mt-4 space-y-3">
                  <div>
                    <label className="text-sm text-gray-600">Nome</label>
                    <input className="w-full border rounded-md px-3 py-2" placeholder="Seu nome" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">WhatsApp</label>
                    <input className="w-full border rounded-md px-3 py-2" placeholder="(61) 9xxxx-xxxx" />
                  </div>
                  <div className="flex gap-2">
                    <select className="flex-1 border rounded-md px-3 py-2">
                      <option>Seguro Auto</option>
                      <option>Seguro Residencial</option>
                      <option>Seguro Vida</option>
                    </select>
                    <input className="w-32 border rounded-md px-3 py-2" placeholder="CEP" />
                  </div>

                  <div className="pt-2">
                    <button type="button" onClick={()=> window.open('https://wa.me/5561984018129?text=Quero%20uma%20cotacao')} className="w-full bg-cta text-white py-3 rounded-lg font-semibold">Gerar Cotação</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* SERVIÇOS */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-bold text-primary">Nossos Serviços</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <a className="block bg-white p-6 rounded-lg shadow hover:shadow-md transition">
              <h3 className="text-lg font-semibold">Seguros</h3>
              <p className="mt-2 text-sm text-gray-600">Auto, Residencial, Vida e muito mais.</p>
            </a>
            <a className="block bg-white p-6 rounded-lg shadow hover:shadow-md transition">
              <h3 className="text-lg font-semibold">Consórcios</h3>
              <p className="mt-2 text-sm text-gray-600">Planos flexíveis para seus objetivos.</p>
            </a>
            <a className="block bg-white p-6 rounded-lg shadow hover:shadow-md transition">
              <h3 className="text-lg font-semibold">Planos de Saúde</h3>
              <p className="mt-2 text-sm text-gray-600">Atendimento PME e individual.</p>
            </a>
          </div>
        </section>

        {/* DIFERENCIAL */}
        <section className="bg-white">
          <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center gap-8">
            <div className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold">24</div>
            <div>
              <h3 className="text-2xl font-bold text-primary">Acompanhamento 24h</h3>
              <p className="mt-2 text-gray-700">Não vendemos apenas uma apólice — acompanhamos você durante todo o contrato. Assistência, dúvidas e suporte emergencial sempre que precisar.</p>
              <div className="mt-4">
                <a href={"https://wa.me/5561984018129"} className="inline-block bg-cta text-white px-5 py-2 rounded-lg">Fale com um especialista</a>
              </div>
            </div>
          </div>
        </section>

        {/* PARCEIROS */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <h4 className="text-lg font-semibold text-primary">Nossas parceiras</h4>
          <div className="mt-6">
            <PartnerCarousel />
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="text-2xl font-bold">12+</div>
              <div className="text-sm text-gray-600">Anos de mercado</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="text-2xl font-bold">4.500+</div>
              <div className="text-sm text-gray-600">Clientes atendidos</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm text-gray-600">Atendimento WhatsApp</div>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="mt-8">
          <div className="max-w-6xl mx-auto px-6 py-12 bg-cta text-white rounded-lg flex items-center justify-between">
            <div>
              <h4 className="text-xl font-bold">Precisa de suporte agora?</h4>
              <p className="mt-1">WhatsApp 24h — atendimento imediato.</p>
            </div>
            <div>
              <a href={"https://wa.me/5561984018129"} className="inline-block bg-white text-cta px-6 py-3 rounded-lg font-semibold">Fale Conosco Imediatamente</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white mt-12">
        <div className="max-w-6xl mx-auto px-6 py-6 text-sm text-gray-600 flex justify-between">
          <div>© {new Date().getFullYear()} America Corretora de Seguros</div>
          <div>Contato: (61) 98401-8129</div>
        </div>
      </footer>
    </>
  )
}

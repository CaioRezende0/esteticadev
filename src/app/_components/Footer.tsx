import {
  Facebook,
  Instagram,
  Youtube,
  MessageCircle,
  MapPin,
  Phone,
} from "lucide-react";

const partners = [
  "Vonixx",
  "Protelim",
  "EasyTech",
  "Autoamerica",
  "Soft99",
  "Alcance Profissional",
];

export function Footer() {
  return (
    <section className="bg-[#020617] py-16 text-white">
      <div className="container mx-auto px-4">
        {/* Parceiros */}
        <div className="border-b border-white/10 pb-10">
          <h4 className="text-3xl font-semibold mb-8 text-center">
            Parceiros & Marcas Profissionais
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {partners.map((item, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur rounded-lg py-4 flex items-center justify-center text-sm font-semibold tracking-wide"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Conteúdo principal */}
        <footer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">
          {/* Marca */}
          <div>
            <h3 className="text-2xl font-bold mb-3">
              AutoPrime Estética Automotiva
            </h3>

            <p className="text-gray-400 mb-5 leading-relaxed">
              Especialistas em estética automotiva premium. Qualidade,
              tecnologia e cuidado em cada detalhe para valorizar seu veículo.
            </p>

            <a
              href="https://wa.me/5599999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 px-5 py-2.5 rounded-lg font-semibold hover:bg-green-600 hover:scale-105 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              Falar no WhatsApp
            </a>
          </div>

          {/* Contatos */}
          <div className="space-y-2">
            <h3 className="text-2xl font-bold mb-3">Contato</h3>

            <p className="flex items-center gap-2 text-gray-300">
              <Phone className="w-4 h-4" />
              (11) 99999-9999
            </p>

            <p className="flex items-center gap-2 text-gray-300">
              <MessageCircle className="w-4 h-4" />
              atendimento@autoprime.com.br
            </p>

            <p className="flex items-center gap-2 text-gray-300">
              <MapPin className="w-4 h-4" />
              Av. Paulista, 1000 — São Paulo, SP
            </p>
          </div>

          {/* Redes */}
          <div>
            <h3 className="text-2xl font-bold mb-3">Redes Sociais</h3>

            <div className="flex gap-4">
              <a
                href="#"
                className="bg-white/5 p-3 rounded-full hover:bg-white/10 transition"
              >
                <Facebook className="w-5 h-5" />
              </a>

              <a
                href="#"
                className="bg-white/5 p-3 rounded-full hover:bg-white/10 transition"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a
                href="#"
                className="bg-white/5 p-3 rounded-full hover:bg-white/10 transition"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </footer>

        {/* Copyright */}
        <div className="border-t border-white/10 mt-12 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} AutoPrime Estética Automotiva — Todos os
          direitos reservados.
        </div>
      </div>
    </section>
  );
}

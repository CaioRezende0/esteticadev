import { MessageCircle } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="bg-[#0F172A] py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Seu carro merece um cuidado profissional.
          </h2>

          <p className="text-gray-300 text-lg md:text-xl">
            Agende agora e transforme a aparência do seu veículo com serviços
            premium em estética automotiva. Vagas limitadas para atendimento
            personalizado.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/5599999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-green-500 px-8 py-4 rounded-xl font-bold text-lg text-white shadow-xl hover:scale-105 hover:bg-green-600 transition-all duration-300"
            >
              <MessageCircle className="w-6 h-6" />
              Agendar pelo WhatsApp
            </a>

            <span className="text-gray-400 text-sm">
              Atendimento rápido • Orçamento sem compromisso
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12">
            <div className="bg-white/5 backdrop-blur rounded-xl p-5">
              <p className="text-white font-bold text-lg">+8 anos</p>
              <p className="text-gray-400 text-sm">de experiência</p>
            </div>

            <div className="bg-white/5 backdrop-blur rounded-xl p-5">
              <p className="text-white font-bold text-lg">100%</p>
              <p className="text-gray-400 text-sm">satisfação dos clientes</p>
            </div>

            <div className="bg-white/5 backdrop-blur rounded-xl p-5">
              <p className="text-white font-bold text-lg">+2.000</p>
              <p className="text-gray-400 text-sm">veículos atendidos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

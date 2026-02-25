import Image from "next/image";
import { MessageCircle } from "lucide-react";

import carImg from "../../../public/images/hero-car.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0F172A] text-white">
      {/* Background mobile */}
      <div className="absolute inset-0 lg:hidden">
        <Image
          src={carImg}
          alt="Carro com estética automotiva premium"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="container mx-auto px-4 pt-16 pb-16 md:pb-0 relative z-10">
        <article className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Conteúdo */}
          <div className="space-y-6 max-w-xl">
            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
              data-aos="fade-down"
            >
              Seu carro com aparência de novo, todos os dias
            </h1>

            <p
              className="text-base md:text-lg text-gray-200"
              data-aos="fade-right"
            >
              Estética automotiva premium com serviços de lavagem detalhada,
              polimento técnico, higienização interna e vitrificação cerâmica
              para proteger, valorizar e transformar seu veículo.
            </p>

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Agendar atendimento pelo WhatsApp"
              className="inline-flex items-center justify-center gap-2 bg-green-500 px-6 py-3 rounded-md font-semibold shadow-lg hover:scale-105 hover:bg-green-600 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Agendar pelo WhatsApp
            </a>

            <p className="text-sm text-gray-300">
              <span className="inline-block bg-black/60 text-white px-2 py-1 rounded-md font-semibold mr-1">
                10%
              </span>
              de desconto na primeira visita
            </p>
          </div>

          {/* Imagem desktop */}
          <div className="hidden lg:block relative h-[420px]">
            <Image
              src={carImg}
              alt="Detalhamento automotivo profissional"
              fill
              priority
              sizes="50vw"
              quality={95}
              className="object-contain"
            />
          </div>
        </article>
      </div>
    </section>
  );
}

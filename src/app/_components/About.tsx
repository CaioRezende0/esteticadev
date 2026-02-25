import Image from "next/image";
import about1 from "../../../public/images/about-1.png";
import about2 from "../../../public/images/about-2.png";
import { Check, MapPin, MessageCircle } from "lucide-react";

export function About() {
  return (
    <section className="bg-[#F4F4F5] py-16">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Imagens */}
          <div className="relative">
            <div
              className="relative w-full h-[400px] rounded-3xl overflow-hidden"
              data-aos="fade-right"
            >
              <Image
                src={about1}
                alt="Processo de estética automotiva profissional"
                fill
                quality={100}
                className="object-cover hover:scale-110 duration-300"
                priority
              />
            </div>

            <div
              className="absolute w-40 h-40 right-4 -bottom-8 border-4 border-[#F4F4F5] rounded-lg overflow-hidden"
              data-aos="fade-left"
            >
              <Image
                src={about2}
                alt="Detalhamento interno automotivo"
                fill
                quality={100}
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Conteúdo */}
          <div className="space-y-6 mt-10">
            <h2 className="text-4xl font-bold text-[#0F172A]">Sobre Nós</h2>

            <p className="text-[#334155]">
              Somos especialistas em estética automotiva premium, oferecendo
              serviços de alto padrão para transformar, proteger e valorizar seu
              veículo. Trabalhamos com técnicas modernas, produtos profissionais
              e atenção minuciosa aos detalhes, garantindo resultados superiores
              em cada atendimento.
            </p>

            <p className="text-[#334155]">
              Nosso compromisso é proporcionar uma experiência única, unindo
              qualidade, transparência e excelência, para que seu carro tenha
              sempre aparência de novo e máxima proteção contra o desgaste do
              dia a dia.
            </p>

            <ul className="space-y-4">
              <li className="flex items-center gap-2 text-[#0F172A]">
                <Check className="text-green-500" />
                Mais de 8 anos de experiência no mercado
              </li>
              <li className="flex items-center gap-2 text-[#0F172A]">
                <Check className="text-green-500" />
                Produtos premium e equipamentos profissionais
              </li>
              <li className="flex items-center gap-2 text-[#0F172A]">
                <Check className="text-green-500" />
                Especialistas certificados em detalhamento automotivo
              </li>
            </ul>

            <div className="flex flex-wrap gap-3">
              <a
                href="#"
                className="bg-green-500 text-white flex items-center justify-center w-fit gap-2 px-5 py-2.5 rounded-md font-semibold shadow-md hover:scale-105 hover:bg-green-600 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                Falar no WhatsApp
              </a>

              <a
                href="#"
                className="bg-[#020617] text-white flex items-center justify-center w-fit gap-2 px-5 py-2.5 rounded-md font-semibold shadow-md hover:scale-105 transition-all duration-300"
              >
                <MapPin className="w-5 h-5" />
                Ver localização
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

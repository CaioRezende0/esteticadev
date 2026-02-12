import Image from "next/image";
import about1 from "../../../public/images/about-1.png";
import about2 from "../../../public/images/about-2.png";
import { Check, MapPin, MessageCircle } from "lucide-react";

export function About() {
  return (
    <section className="bg-[#FDF6EC] py-16">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div
              className="relative w-full h-[400px] rounded-3xl overflow-hidden"
              data-aos="fade-right"
            >
              <Image
                src={about1}
                alt="Foto do Cachorro"
                fill
                quality={100}
                className="object-cover hover:scale-110 duration-300"
                priority
              />
            </div>
            <div
              className="absolute w-40 h-40 right-4 -bottom-8 border-4 border-[#FDF6EC] rounded-lg overflow-hidden"
              data-aos="fade-left"
            >
              <Image
                src={about2}
                alt="Foto do Gato"
                fill
                quality={100}
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="space-y-6 mt-10">
            <h2 className="text-4xl font-bold">Sobre</h2>
            <p>
              Na PetDev oferecemos serviços de alta qualidade para garantir o
              bem-estar e a felicidade do seu companheiro peludo. Nossa equipe
              de profissionais apaixonados está comprometida em fornecer
              cuidados excepcionais, desde banhos e tosas até consultas
              veterinárias e treinamento. Com a PetDev, seu pet receberá o
              carinho e a atenção que merece, enquanto você desfruta da
              tranquilidade de saber que ele está em boas mãos.
            </p>

            <ul className="space-y-4">
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Aberto desde 2015
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Qualidade e cuidado em cada serviço
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Equipe de profissionais especializados
              </li>
            </ul>

            <div className="flex gap-2 ">
              <a
                href="#"
                className="bg-[#E84C3D] text-white flex items-center justify-center w-fit gap-2 px-4 py-2 rounded-md font-semibold hover:scale-110 transition-transform duration-300"
              >
                <MessageCircle className="text-white w-5 h-5" />
                Contato via WhatsApp
              </a>
              <a
                href="#"
                className="text-black flex items-center justify-center w-fit gap-2 px-4 py-2 rounded-md font-semibold hover:scale-110 transition-transform duration-300"
              >
                <MapPin className="text-black w-5 h-5" />
                Endereço da loja
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

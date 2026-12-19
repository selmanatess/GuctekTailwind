import React, { useState } from "react";
import logo from "../assets/logo1.png";

const cards = [
  {
    id: 1,
    label: "Kart 1",
    img: "https://tssmuhendislik.com/wp-content/uploads/2025/06/1-Loader-General-Purpose-Bucket-1.png",
    description:
      "Genel amaç kovası, toprak, kum ve çakıl gibi malzemelerin yüklenmesi için idealdir. Yüksek dayanımlı çelik yapısıyla uzun ömürlü kullanım sunar.",
  },
  {
    id: 2,
    label: "Kart 2",
    img: "https://tssmuhendislik.com/wp-content/uploads/2025/06/2-Loader-Rock-Bucket.png",
    description:
      "Kaya kovası, taş ocakları ve madencilik sahalarında sert kaya ve moloz yüklemek için tasarlanmıştır. Güçlendirilmiş kenar ve taban plateli yapısıyla aşınmaya karşı dirençlidir.",
  },
  {
    id: 3,
    label: "Kart 3",
    img: "https://tssmuhendislik.com/wp-content/uploads/2025/06/3-Loader-XHD-Bucket.png",
    description:
      "Ağır hizmet kaya kovası, en zorlu koşullarda bile yüksek performans sağlar. Ekstra takviyeli yapısıyla maksimum yük kapasitesi ve uzun kullanım ömrü sunar.",
  },
  {
    id: 4,
    label: "Kart 4",
    img: "https://tssmuhendislik.com/wp-content/uploads/2025/06/Adsiz-tasarim-11.png",
    description:
      "Hafif malzeme kovası, tahıl, talaş ve benzeri düşük yoğunluklu malzemelerin taşınmasında kullanılır. Geniş hacimli yapısıyla iş verimliliğini artırır.",
  },
  {
    id: 5,
    label: "Kart 5",
    img: "https://tssmuhendislik.com/wp-content/uploads/2025/06/Adsiz-tasarim-12.png",
    description:
      "Yüksekten devirmeli kova, yüksek kenarlı araçlara ve silolara yükleme yapılması gereken durumlarda tercih edilir. Özel devirme mekanizmasıyla güvenli boşaltım sağlar.",
  },
  {
    id: 6,
    label: "Kart 6",
    img: "https://tssmuhendislik.com/wp-content/uploads/2025/06/6-Hot-Slag-Bucket.png",
    description:
      "Cürüf kovası, demir-çelik tesislerinde sıcak cüruf ve atık malzemelerin taşınması için özel olarak üretilmiştir. Yüksek ısıya dayanıklı malzemesiyle güvenli çalışma ortamı sunar.",
  },
];

interface CardType {
  id: number;
  label: string;
  img: string;
  description: string;
}

function GlassCard({ card }: { card: CardType }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        relative overflow-hidden rounded-2xl cursor-pointer select-none
        w-[clamp(200px,28vw,280px)] h-[clamp(260px,36vw,360px)]
        bg-gray-200/60 backdrop-blur-md
        shadow-[12px_17px_51px_rgba(0,0,0,0.22)]
        transition-all duration-500
        ${hovered ? "border border-black scale-105" : "border border-white scale-100"}
      `}
    >
      {/* Image layer — always visible */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-5 rounded-2xl overflow-hidden">

        {/* Logo background — fixed centering */}
        <img
          src={logo}
          alt="background"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 object-contain opacity-75 z-0"
        />

        {/* Product image */}
        <img
          src={card.img}
          alt={card.label}
          className="relative z-10 w-full h-44 object-contain top-4 rounded-lg"
        />

        {/* Card title */}
        <p className="relative z-10 mt-4 font-extrabold text-base text-[#1a1a2e] text-center">
          {card.label}
        </p>
      </div>

      {/* Description panel — slides up from bottom */}
      <div
        className={`
          absolute bottom-0 left-0 right-0 h-3/4 z-20
          flex flex-col items-center justify-center gap-2 p-4
          bg-gray-200/75 border-t border-black/10
          rounded-b-2xl transition-transform duration-500
          ${hovered ? "translate-y-0" : "translate-y-full"}
        `}
      >
        <p className="font-extrabold text-sm md:text-base text-orange-500 text-center">
          {card.label}
        </p>
        <p className="font-semibold text-xs md:text-sm text-[#1a1a2e] text-center leading-relaxed">
          {card.description}
        </p>
        <div className="mt-2 px-4 py-1.5 bg-orange-500 rounded-full text-white text-xs font-bold">
          Detaylı Bilgi →
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <div>
      <div className="border-b-2 border-orange-600 w-fit mx-auto md:mx-0 md:ml-8">
        <h3 className="text-center md:text-start text-lg md:text-xl lg:text-2xl font-bold text-orange-600 mt-8 mb-1">
          Pim
        </h3>
      </div>

      <div className="md:mx-8 md:my-5 mx-3 my-3">
        <p className="text-sm md:text-base">
          {"  "}
          İş makineleri için pimler, hareketli parçaları güvenli ve sağlam şekilde birleştirerek makinenizin stabil, verimli ve uzun ömürlü çalışmasını sağlar. Yüksek dayanımlı yapısı sayesinde ağır yükleri sorunsuz taşır, aşınmayı azaltır ve arıza riskini minimuma indirir. Doğru pim, makinenizin performansını doğrudan artırır.
        </p>
      </div>

      <div className="mt-3 md:mx-8 flex flex-wrap gap-6 justify-center">
        {cards.map((card) => (
          <GlassCard key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
}
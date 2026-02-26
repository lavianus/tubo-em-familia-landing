import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Play, ArrowRight, Instagram, Youtube, Mail, Plus } from 'lucide-react';

function Preloader({ onComplete }: { onComplete: () => void }) {
  const [currentImg, setCurrentImg] = useState(0);
  const images = [
    "https://picsum.photos/seed/surf1/1920/1080",
    "https://picsum.photos/seed/surf2/1920/1080",
    "https://picsum.photos/seed/surf3/1920/1080",
    "https://picsum.photos/seed/surf4/1920/1080",
    "https://picsum.photos/seed/surf5/1920/1080",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImg(prev => {
        if (prev >= images.length - 1) {
          clearInterval(interval);
          setTimeout(onComplete, 300);
          return prev;
        }
        return prev + 1;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-50 bg-[#050505] flex items-center justify-center overflow-hidden"
    >
      <img
        src={images[currentImg]}
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        alt="loading"
        referrerPolicy="no-referrer"
      />
      <div className="relative z-10 mix-blend-difference">
        <h1 className="text-white text-5xl md:text-8xl font-sans font-bold uppercase tracking-tighter">
          Tubo em Família
        </h1>
      </div>
    </motion.div>
  );
}

function Hero() {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 400]);
  const opacityBg = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Transform values for the title animation
  const titleScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.5]);
  const titleY = useTransform(scrollYProgress, [0, 0.5], ["0%", "100%"]);
  const titleX = useTransform(scrollYProgress, [0, 0.5], ["0%", "0%"]);

  // We make the whole text container flex based so content moves naturally and we only scale the H1
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#050505]">
      <motion.div
        style={{ y: yBg, opacity: opacityBg }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#050505] z-10" />
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-60"
          src="https://www.dropbox.com/scl/fi/oui51nytkyni7jtcgot6v/V5.-Teaser-Tubo-em-Familia.mov?rlkey=ikvlwx708bw5k5m0xotikdyhu&st=bn9u1cwv&raw=1"
        />
      </motion.div>

      <div className="relative z-10 w-full max-w-[100rem] mx-auto px-6 h-full pb-24 flex flex-col justify-end">
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 0.5 }}
          transition={{ duration: 1.5, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="origin-bottom-left"
        >
          <div className="overflow-hidden mb-2">
            <motion.p
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="text-xs md:text-sm uppercase tracking-[0.4em] text-white/70 font-sans font-semibold"
            >
              Temporada 1 • 4 Episódios
            </motion.p>
          </div>

          <div className="overflow-hidden mb-8">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="text-[12vw] leading-[0.85] font-bold tracking-tighter font-sans uppercase text-white whitespace-nowrap"
            >
              Tubo em <br />
              <span className="font-serif italic font-normal text-white/80 lowercase tracking-normal text-[13vw]">família</span>
            </motion.h1>
          </div>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-auto">
          <div className="overflow-hidden max-w-xl">
            <motion.p
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              className="text-lg md:text-2xl text-white/60 font-sans font-light leading-relaxed"
            >
              Uma jornada real pela Indonésia. Surf, jiu-jitsu e a busca pela onda perfeita; todos juntos.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex items-center gap-6"
          >
            <button className="flex items-center gap-4 text-white hover:text-[#F26419] transition-colors font-sans uppercase tracking-widest text-xs font-bold group">
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md group-hover:border-[#F26419] transition-colors">
                <Play className="w-5 h-5 fill-current ml-1" />
              </div>
              Ver Trailer
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const photos = [
  { id: 1, title: "Arrumando as pranchas", desc: "A ansiedade antes do voo", img: "https://picsum.photos/seed/surf1/800/1000" },
  { id: 2, title: "Chegada na Indonésia", desc: "O choque cultural e os sorrisos", img: "https://picsum.photos/seed/surf2/800/1000" },
  { id: 3, title: "O primeiro mar", desc: "Pai e filhos remando juntos", img: "https://picsum.photos/seed/surf3/800/1000" },
  { id: 4, title: "Caldo e aprendizado", desc: "A força da natureza ensina", img: "https://picsum.photos/seed/surf4/800/1000" },
  { id: 5, title: "Tatame improvisado", desc: "Treino de jiu-jitsu no fim de tarde", img: "https://picsum.photos/seed/surf5/800/1000" },
  { id: 6, title: "Mãe na onda", desc: "O momento de brilhar", img: "https://picsum.photos/seed/surf6/800/1000" },
  { id: 7, title: "Jantar local", desc: "Comida apimentada e risadas", img: "https://picsum.photos/seed/surf7/800/1000" },
  { id: 8, title: "Pôr do sol", desc: "A recompensa do dia em família", img: "https://picsum.photos/seed/surf8/800/1000" },
];

function Carousel() {
  return (
    <section className="py-32 bg-[#050505] relative z-10">
      <div className="max-w-[100rem] mx-auto px-6 mb-20 flex justify-between items-end">
        <h2 className="text-4xl md:text-6xl font-sans font-bold uppercase tracking-tighter text-white">
          Nossa <span className="font-serif italic text-white/50 font-normal lowercase">jornada</span>
        </h2>
        <p className="hidden md:block text-white/40 font-mono text-sm uppercase tracking-widest">
          Arraste para explorar
        </p>
      </div>

      <div className="flex gap-8 overflow-x-auto px-6 pb-12 snap-x snap-mandatory scrollbar-hide">
        {photos.map((photo, idx) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            className="min-w-[85vw] md:min-w-[45vw] lg:min-w-[30vw] snap-center relative group cursor-pointer"
          >
            <div className="overflow-hidden aspect-[3/4] bg-white/5">
              <img
                src={photo.img}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-70 group-hover:opacity-100 grayscale group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="mt-8 flex justify-between items-start">
              <div>
                <h3 className="text-white font-sans font-bold text-xl md:text-2xl uppercase tracking-tight mb-2">{photo.title}</h3>
                <p className="text-white/50 font-serif italic text-lg md:text-xl">{photo.desc}</p>
              </div>
              <span className="text-white/20 font-mono text-sm">0{photo.id}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="py-32 md:py-48 bg-white text-black relative z-20 rounded-t-[3rem] md:rounded-t-[5rem] -mt-10">
      <div className="max-w-[100rem] mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-200px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-7xl lg:text-[7rem] font-serif leading-[1.05] tracking-tight mb-32 max-w-6xl"
        >
          "A verdadeira aventura não é o lugar que você visita; <span className="italic text-black/40">é quem está do seu lado no mar.</span>"
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-12">
            <h3 className="text-2xl md:text-3xl font-sans font-bold uppercase tracking-tighter">O que você vai sentir</h3>
            <div className="space-y-8">
              {[
                "A adrenalina de surfar ondas de classe mundial em picos isolados.",
                "A disciplina do jiu-jitsu aplicada na vida real e na convivência.",
                "Os perrengues e as alegrias de viajar o mundo com três filhos.",
                "A conexão profunda que só a natureza pode proporcionar a uma família."
              ].map((text, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="flex items-start gap-6 border-t border-black/10 pt-8"
                >
                  <span className="font-mono text-sm text-black/30 mt-1">0{i + 1}</span>
                  <p className="text-xl md:text-2xl font-sans font-light leading-relaxed">{text}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-[4/5] overflow-hidden bg-black/5"
          >
            <img
              src="https://picsum.photos/seed/family-portrait/1000/1200"
              alt="Família"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const episodes = [
  {
    num: "01",
    title: "O Salto no Desconhecido",
    synopsis: "A família desembarca na Indonésia e enfrenta o fuso horário e as estradas caóticas. O primeiro contato com o mar traz surpresas.",
    tease: "Uma prancha quebrada logo na primeira queda.",
    img: "https://picsum.photos/seed/ep1/1200/600"
  },
  {
    num: "02",
    title: "Respeito ao Mar e ao Tatame",
    synopsis: "Os dias ganham rotina. Manhãs nas ondas perfeitas e tardes de jiu-jitsu para manter o corpo e a mente fortes.",
    tease: "O filho mais novo encara uma onda que parecia grande demais.",
    img: "https://picsum.photos/seed/ep2/1200/600"
  },
  {
    num: "03",
    title: "A Tempestade e a Calmaria",
    synopsis: "O clima muda e a família precisa encontrar alternativas. Uma jornada pelo interior da ilha revela uma cultura fascinante.",
    tease: "Um jantar com moradores locais que termina em festa.",
    img: "https://picsum.photos/seed/ep3/1200/600"
  },
  {
    num: "04",
    title: "O Tubo Perfeito",
    synopsis: "O último swell da viagem chega. É a chance de todos pegarem a melhor onda de suas vidas antes de voltar para casa.",
    tease: "O pai e a mãe dividindo a mesma onda no pôr do sol.",
    img: "https://picsum.photos/seed/ep4/1200/600"
  }
];

function Episodes() {
  const [hoveredEp, setHoveredEp] = useState<string | null>(null);

  return (
    <section className="py-32 bg-[#050505] text-white relative">
      <div className="max-w-[100rem] mx-auto px-6">
        <div className="mb-24 flex justify-between items-end">
          <h2 className="text-4xl md:text-6xl font-sans font-bold uppercase tracking-tighter">
            Episódios
          </h2>
          <p className="text-white/40 font-mono text-sm uppercase tracking-widest">
            Indonésia
          </p>
        </div>

        <div className="flex flex-col border-t border-white/10">
          {episodes.map((ep, idx) => (
            <motion.div
              key={ep.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onMouseEnter={() => setHoveredEp(ep.num)}
              onMouseLeave={() => setHoveredEp(null)}
              className="group relative border-b border-white/10 py-12 md:py-16 cursor-pointer overflow-hidden"
            >
              <div
                className={`absolute inset-0 z-0 transition-opacity duration-700 pointer-events-none hidden md:block ${hoveredEp === ep.num ? 'opacity-40' : 'opacity-0'}`}
              >
                <img src={ep.img} alt={ep.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent" />
              </div>

              <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
                <span className="text-4xl md:text-6xl font-serif italic text-white/20 group-hover:text-[#F26419] transition-colors duration-500">
                  {ep.num}
                </span>

                <div className="flex-1">
                  <h3 className="text-3xl md:text-5xl font-sans font-bold uppercase tracking-tighter mb-4 group-hover:translate-x-4 transition-transform duration-500">
                    {ep.title}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-8 max-w-4xl opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                    <p className="font-sans font-light text-lg leading-relaxed">{ep.synopsis}</p>
                    <div className="border-l border-white/20 pl-6">
                      <p className="font-mono text-xs uppercase tracking-widest text-[#F26419] mb-2">Cena Destaque</p>
                      <p className="font-serif italic text-lg">{ep.tease}</p>
                    </div>
                  </div>
                </div>

                <div className="hidden md:flex w-16 h-16 rounded-full border border-white/20 items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 shrink-0">
                  <Plus className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeadCapture() {
  return (
    <section className="py-32 md:py-48 bg-[#F26419] text-black relative overflow-hidden">
      <div className="max-w-[100rem] mx-auto px-6 relative z-10 flex flex-col lg:flex-row gap-20 items-center">
        <div className="flex-1">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-[6rem] font-sans font-bold uppercase tracking-tighter leading-[0.9] mb-8"
          >
            Por onde <br />
            <span className="font-serif italic font-normal">vai passar</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-3xl font-sans font-light max-w-xl"
          >
            Estamos definindo a plataforma. Entre na lista e seja o primeiro a saber quando e onde assistir.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full max-w-xl"
        >
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="relative">
              <input
                type="text"
                placeholder="Seu nome"
                className="w-full bg-transparent border-b-2 border-black/20 py-4 text-2xl font-sans font-light placeholder:text-black/40 focus:outline-none focus:border-black transition-colors"
                required
              />
            </div>
            <div className="relative">
              <input
                type="email"
                placeholder="Seu melhor email"
                className="w-full bg-transparent border-b-2 border-black/20 py-4 text-2xl font-sans font-light placeholder:text-black/40 focus:outline-none focus:border-black transition-colors"
                required
              />
            </div>
            <button
              type="submit"
              className="mt-8 group relative w-full py-6 bg-black text-white rounded-full font-sans font-bold uppercase tracking-widest text-sm overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Avisem-me <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </span>
            </button>
            <p className="text-black/50 font-mono text-xs uppercase tracking-widest text-center mt-4">
              Prometemos não enviar spam.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#050505] text-white py-12 border-t border-white/10">
      <div className="max-w-[100rem] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <h3 className="font-sans font-bold uppercase tracking-widest text-xl mb-2">Tubo em Família</h3>
          <p className="text-white/40 font-mono text-xs uppercase tracking-widest">© {new Date().getFullYear()} Todos os direitos reservados.</p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-white/40 hover:text-white transition-colors">
            <Instagram className="w-6 h-6" />
          </a>
          <a href="#" className="text-white/40 hover:text-white transition-colors">
            <Youtube className="w-6 h-6" />
          </a>
          <a href="#" className="text-white/40 hover:text-white transition-colors">
            <Mail className="w-6 h-6" />
          </a>
        </div>

        <div className="text-center md:text-right font-mono text-xs uppercase tracking-widest flex flex-col gap-4 text-white/40">
          <a href="#" className="hover:text-white transition-colors">Contato para parcerias</a>
          <a href="#" className="hover:text-white transition-colors">Aviso de privacidade</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#F26419] selection:text-white">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Hero />
        <Carousel />
        <About />
        <Episodes />
        <LeadCapture />
        <Footer />
      </motion.div>
    </div>
  );
}

const SITE_DATA = {
  salon: {
    name: "Beleza Oculta",
    tagline: "Onde cada detalhe revela a sua melhor versão",
    phone: "(88) 8115-0972",
    whatsapp: "558881150972",
    address: "Sabiaguaba, Amontada – CE, 62540-000",
    hours: "Seg–Sex 09h–20h  ·  Sáb 08h–18h  ·  Dom 10h–15h",
    instagram: "https://www.instagram.com/belezaocultahair/",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.3!2d-38.5!3d-3.73!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwNDMnNDguMCJTIDM4wrAzMCcwMC4wIlc!5e0!3m2!1spt-BR!2sbr!4v1234567890"
  },

  services: [
    { icon: "scissors", name: "Corte & Modelagem", desc: "Transformamos fios em arte. Cortes personalizados ao formato do rosto.", price: "A partir de R$ 80" },
    { icon: "palette", name: "Coloração & Mechas", desc: "Técnicas exclusivas: balayage, ombré, iluminação e coloração total.", price: "A partir de R$ 150" },
    { icon: "sparkles", name: "Tratamentos Capilares", desc: "Hidratação, reconstrução e cronograma capilar para cabelos saudáveis.", price: "A partir de R$ 120" },
    { icon: "gem", name: "Unhas & Nail Art", desc: "Manicure, pedicure, gel e nail art exclusiva para cada ocasião.", price: "A partir de R$ 60" },
    { icon: "wand-2", name: "Maquiagem Profissional", desc: "Make para eventos, noivas, formaturas e produções especiais.", price: "A partir de R$ 200" },
    { icon: "eye", name: "Sobrancelhas & Cílios", desc: "Design, micropigmentação, laminação e extensão de cílios.", price: "A partir de R$ 70" }
  ],

  beautyTips: [
    {
      category: "Cabelos",
      title: "Hidratação em Casa",
      tip: "Misture 1 colher de mel com óleo de argan e aplique nos fios por 20 minutos antes do banho. O segredo está na frequência: repita semanalmente.",
      icon: "droplets"
    },
    {
      category: "Pele",
      title: "Rotina Noturna",
      tip: "A noite é quando a pele mais se regenera. Use vitamina C à noite combinada com hidratante facial para acordar com brilho natural.",
      icon: "moon"
    },
    {
      category: "Unhas",
      title: "Duração da Base",
      tip: "Antes de aplicar esmalte, passe álcool 70% nas unhas para remover a oleosidade natural. Isso garante até 2x mais durabilidade.",
      icon: "star"
    },
    {
      category: "Maquiagem",
      title: "Base Perfeita",
      tip: "Aplique primer e espere 3 minutos antes da base. Esse intervalo faz toda a diferença no resultado final e na fixação.",
      icon: "scan-face"
    }
  ],

  gallery: [
    { label: "Transformação",      src: "src/assets/gallery/transformada_1.jpg", cat: "transformacao" },
    { label: "Morena Iluminada",   src: "src/assets/gallery/morena_1.jpg",       cat: "coloracao" },
    { label: "Mechas Douradas",    src: "src/assets/gallery/mechas_1.jpg",       cat: "coloracao" },
    { label: "Maravilhosa",        src: "src/assets/gallery/maravilhosa_1.jpg",  cat: "coloracao" },
    { label: "Morena Iluminada",   src: "src/assets/gallery/morena_2.jpg",       cat: "coloracao" },
    { label: "Transformação",      src: "src/assets/gallery/transformada_2.jpg", cat: "transformacao" },
    { label: "Mechas Perfeitas",   src: "src/assets/gallery/mechas_2.jpg",       cat: "coloracao" },
    { label: "Maravilhosa",        src: "src/assets/gallery/maravilhosa_2.jpg",  cat: "coloracao" },
    { label: "Linha Hidronutrição",src: "src/assets/gallery/hidronutricao.jpg",  cat: "produtos" },
    { label: "Linha Terapia",      src: "src/assets/gallery/terapia.jpg",        cat: "produtos" },
    { label: "Linha Reconstrução", src: "src/assets/gallery/reconstrucao.jpg",   cat: "produtos" },
  ],

  testimonials: [
    { name: "Ana Paula M.", text: "Saí me sentindo completamente renovada! A atenção ao detalhe é incomparável. Já é meu salão de referência.", stars: 5 },
    { name: "Gabriela S.", text: "Fiz minha maquiagem de noiva aqui e o resultado foi além do que eu sonhava. Equipe incrível!", stars: 5 },
    { name: "Júlia R.", text: "O cronograma capilar transformou meu cabelo em 3 meses. Nunca tive fios tão saudáveis!", stars: 5 }
  ]
};

export default SITE_DATA;

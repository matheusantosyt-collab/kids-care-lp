// Conteúdo do Espaço Infantil Kids Care, tirado do material enviado (Conteudo.txt e artes de 2027).
// Fotos ilustrativas do Unsplash (ver public/assets/fotos/CREDITOS.md); só o logo é da escola.
// TODO(revisar): confirmar horários e idades atendidas.
// TODO(revisar): o cartaz anuncia transporte escolar; ficou fora dos serviços até a escola confirmar.

const whatsappNumero = '5581999371350'
const mensagem = 'Olá! Gostaria de agendar uma visita ao Kids Care.'

export type Servico = { nome: string; texto: string; image: string }

export const content = {
  nome: 'Espaço Infantil Kids Care',
  curto: 'Kids Care',
  logo: 'assets/logo.webp',
  contato: {
    whatsapp: '(81) 99937-1350',
    whatsappLink: `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(mensagem)}`,
    rua: 'Rua Celestino Neves, 148',
    bairro: 'Iputinga, Recife – PE',
    cep: '50670-400',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+Celestino+Neves+148+Iputinga+Recife+PE',
    mapaEmbed: 'https://www.google.com/maps?q=Rua+Celestino+Neves+148+Iputinga+Recife+PE&output=embed',
  },
  instagram: 'https://www.instagram.com/espacoinfantil.kidscaree/',
  // textos curtos das artes de matrícula; o do reforço não aparece nas artes
  servicos: [
    { nome: 'Berçário', texto: 'Cuidado e estímulo em cada fase.', image: 'assets/fotos/servico-bercario.webp' },
    { nome: 'Educação Infantil', texto: 'Aprendizado com alegria e propósito, em uma rotina com atividades educativas e esportes.', image: 'assets/fotos/servico-infantil.webp' },
    { nome: 'Hotelzinho', texto: 'Mais tranquilidade para você.', image: 'assets/fotos/servico-hotelzinho.webp' },
    { nome: 'Reforço escolar', texto: 'Apoio para a criança seguir aprendendo.', image: 'assets/fotos/servico-reforco.webp' }, // TODO(revisar): texto a validar com a escola
    { nome: 'Colônia de férias', texto: 'Diversão e muitas aventuras: atividades recreativas, esportes, culinária e muito mais.', image: 'assets/fotos/servico-colonia.webp' },
  ] as Servico[],
  diferenciais: [
    { title: 'Ambiente seguro e estruturado', image: 'assets/fotos/espaco-sala.webp', alt: 'Sala clara de educação infantil com mesinhas e brinquedos (foto ilustrativa)' },
    { title: 'Atividades que estimulam o desenvolvimento', image: 'assets/fotos/espaco-blocos.webp', alt: 'Menino empilhando cubos coloridos (foto ilustrativa)' },
    { title: 'Equipe qualificada e carinhosa', image: 'assets/fotos/espaco-equipe.webp', alt: 'Professora mostrando blocos coloridos a crianças pequenas (foto ilustrativa)' },
    { title: 'Respeito à individualidade de cada criança', image: 'assets/fotos/espaco-brincar.webp', alt: 'Criança sorrindo numa piscina de bolinhas (foto ilustrativa)' },
  ],
}

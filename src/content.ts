// Conteúdo do Espaço Infantil Kids Care, tirado do material enviado (Conteudo.txt e artes de 2027).
// TODO(revisar): confirmar horários, idades atendidas e autorização de uso das imagens com crianças.
// TODO(revisar): o cartaz anuncia transporte escolar; ficou fora dos serviços até a escola confirmar.

const whatsappNumero = '5581999371350'
const mensagem = 'Olá! Gostaria de agendar uma visita ao Kids Care.'

export type Servico = { nome: string; texto: string }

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
    { nome: 'Berçário', texto: 'Cuidado e estímulo em cada fase.' },
    { nome: 'Educação Infantil', texto: 'Aprendizado com alegria e propósito, em uma rotina com atividades educativas e esportes.' },
    { nome: 'Hotelzinho', texto: 'Mais tranquilidade para você.' },
    { nome: 'Reforço escolar', texto: 'Apoio para a criança seguir aprendendo.' }, // TODO(revisar): texto a validar com a escola
    { nome: 'Colônia de férias', texto: 'Diversão e muitas aventuras: atividades recreativas, esportes, culinária e muito mais.' },
  ] as Servico[],
  diferenciais: [
    { title: 'Ambiente seguro e estruturado', image: 'assets/sala.webp', alt: 'Sala do Kids Care com mesas coloridas' },
    { title: 'Atividades que estimulam o desenvolvimento', image: 'assets/atividade.webp', alt: 'Criança mostrando uma atividade com a palavra RODA' },
    { title: 'Equipe qualificada e carinhosa', image: 'assets/criancas-sala.webp', alt: 'Crianças desenhando na sala, na arte de matrículas 2027' },
    { title: 'Respeito à individualidade de cada criança', image: 'assets/criancas-colonia.webp', alt: 'Crianças sorrindo com o uniforme do Kids Care' },
  ],
}

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const obras = [
  {
    nome: "Reforma Completa Apartamento 302",
    cliente: "Mariana Costa",
    endereco: "Rua das Palmeiras, 302 - Apto 12 - Vila Mariana, Sao Paulo - SP",
    status: "ORCAMENTO",
    prazo: new Date("2026-06-15T00:00:00.000Z"),
    descricao:
      "Levantamento inicial para modernizacao de cozinha, banheiros e troca de revestimentos do apartamento.",
    checklistItens: []
  },
  {
    nome: "Adequacao de Escritório Comercial",
    cliente: "Studio Norte Arquitetura",
    endereco: "Avenida Paulista, 1842 - Bela Vista, Sao Paulo - SP",
    status: "APROVADA",
    prazo: new Date("2026-07-10T00:00:00.000Z"),
    descricao:
      "Obra aprovada para adequacao de layout, forro, iluminacao e pontos eletricos em sala comercial.",
    checklistItens: [
      { titulo: "Assinatura do contrato", concluido: true },
      { titulo: "Definicao do cronograma executivo", concluido: true },
      { titulo: "Compra inicial de materiais", concluido: false }
    ]
  },
  {
    nome: "Reforma de Fachada Residencial",
    cliente: "Condominio Jardim das Acacias",
    endereco: "Rua Joao Tibirica, 88 - Santana, Sao Paulo - SP",
    status: "EM_ANDAMENTO",
    prazo: new Date("2026-05-30T00:00:00.000Z"),
    descricao:
      "Recuperacao de fachada com pintura externa, reparo de trincas e revisao dos pontos de drenagem.",
    checklistItens: [
      { titulo: "Montagem de andaimes", concluido: true },
      { titulo: "Tratamento das fissuras", concluido: true },
      { titulo: "Aplicacao de selador", concluido: false },
      { titulo: "Pintura final", concluido: false }
    ]
  },
  {
    nome: "Ampliacao de Area Gourmet",
    cliente: "Rafael e Bianca Almeida",
    endereco: "Alameda das Quaresmeiras, 415 - Granja Viana, Cotia - SP",
    status: "PAUSADA",
    prazo: new Date("2026-08-05T00:00:00.000Z"),
    descricao:
      "Ampliacao da varanda com cobertura, bancada em granito e infraestrutura para churrasqueira e pia.",
    checklistItens: [
      { titulo: "Demolicao da parede lateral", concluido: true },
      { titulo: "Execucao da nova fundacao", concluido: true },
      { titulo: "Instalacao da cobertura metalica", concluido: false }
    ]
  },
  {
    nome: "Modernizacao de Loja de Rua",
    cliente: "Boutique Aurora",
    endereco: "Rua Augusta, 611 - Consolacao, Sao Paulo - SP",
    status: "CONCLUIDA",
    prazo: new Date("2026-04-05T00:00:00.000Z"),
    descricao:
      "Atualizacao completa da loja com troca de piso, marcenaria de exposicao e pintura interna.",
    checklistItens: [
      { titulo: "Remocao do piso antigo", concluido: true },
      { titulo: "Instalacao da marcenaria", concluido: true },
      { titulo: "Entrega final ao cliente", concluido: true }
    ]
  },
  {
    nome: "Reforma de Banheiros Corporativos",
    cliente: "Clinica Vida Plena",
    endereco: "Rua Afonso Braz, 579 - Vila Nova Conceicao, Sao Paulo - SP",
    status: "EM_ANDAMENTO",
    prazo: new Date("2026-06-25T00:00:00.000Z"),
    descricao:
      "Reforma setorizada dos banheiros com troca de loucas, metais, divisorias e revestimentos.",
    checklistItens: [
      { titulo: "Isolamento da area de obra", concluido: true },
      { titulo: "Remocao dos revestimentos", concluido: true },
      { titulo: "Impermeabilizacao", concluido: false },
      { titulo: "Instalacao de metais e loucas", concluido: false }
    ]
  }
];

async function main() {
  await prisma.checklistItem.deleteMany();
  await prisma.obra.deleteMany();

  for (const obra of obras) {
    const { checklistItens, ...obraData } = obra;

    await prisma.obra.create({
      data: {
        ...obraData,
        checklistItens: checklistItens.length
          ? {
              create: checklistItens
            }
          : undefined
      }
    });
  }

  console.log(`Seed concluido com ${obras.length} obras demo.`);
}

main()
  .catch((error) => {
    console.error("Erro ao executar seed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

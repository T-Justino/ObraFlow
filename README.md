# ObraFlow

MVP full stack para gestão simples de obras e reformas, criado para portfólio com foco em fluxo real de produto: autenticação demo, acompanhamento operacional e persistência em banco.

## Status do projeto

Concluído como MVP de portfólio e pronto para demonstração local.

## Visão do projeto

O ObraFlow foi pensado como um projeto enxuto, mas completo o suficiente para demonstrar decisões reais de produto e engenharia. A proposta é cobrir um fluxo coerente de uso, desde o acesso à aplicação até o acompanhamento de uma obra com checklist, sem inflar o escopo com funcionalidades que não agregariam valor nesta etapa.

Em vez de simular telas isoladas, o projeto prioriza uma jornada conectada: login, leitura de métricas, cadastro de obra, navegação para detalhe e atualização de checklist com persistência em banco.

## Stack utilizada

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL

## Funcionalidades implementadas

- Login demo com sessão simples via cookie
- Proteção básica das rotas internas
- Dashboard com métricas reais do banco
- Listagem de obras com dados persistidos
- Cadastro de nova obra
- Tela de detalhe da obra
- Checklist funcional por obra
- Seed com dados demo para apresentação

## Como rodar localmente

1. Clone o repositório e acesse a pasta do projeto:

```powershell
cd obraflow
```

2. Instale as dependências:

```powershell
npm install
```

3. Inicie a aplicação em modo de desenvolvimento:

```powershell
npm run dev
```

4. Abra no navegador:

```text
http://localhost:3000
```

## Como configurar banco e seed

1. Crie um arquivo `.env` na raiz do projeto com uma conexão PostgreSQL válida:

```env
DATABASE_URL="postgresql://postgres:SUA_SENHA@localhost:5432/obraflow?schema=public"
DEMO_LOGIN_EMAIL="demo@obraflow.local"
DEMO_LOGIN_PASSWORD="obraflow-demo"
```

2. Gere e aplique a estrutura do banco:

```powershell
npx prisma migrate dev
```

3. Popule a base com dados de demonstração:

```powershell
npm run prisma:seed
```

4. Se quiser inspecionar os dados no Prisma Studio:

```powershell
npm run prisma:studio
```

## Credenciais demo

- Email: `demo@obraflow.local`
- Senha: `obraflow-demo`

## Fluxo recomendado para demonstração

1. Entrar pela rota `/login`
2. Acessar o `/dashboard` e visualizar as métricas principais
3. Ir para `/obras` e revisar a listagem
4. Cadastrar uma nova obra em `/obras/nova`
5. Abrir o detalhe da obra criada
6. Adicionar itens ao checklist e marcar/desmarcar conclusão

## Limitações atuais do MVP

- Autenticação simples, voltada apenas para demonstração
- Sem edição ou exclusão de obras
- Sem edição ou exclusão de itens do checklist
- Sem filtros avançados, paginação ou relatórios
- Sem cobertura de testes automatizados nesta versão

## Próximas melhorias planejadas

- Edição de obra
- Exclusão de obra com confirmação
- Melhorias na gestão de checklist
- Filtros e ordenação na listagem
- Autenticação mais robusta para um cenário além de demo

## Objetivo de portfólio

Este projeto foi desenvolvido para demonstrar capacidade de construir uma aplicação full stack pequena, mas consistente, com integração entre interface, regras de fluxo, autenticação simples e persistência real em banco de dados.

O foco não é parecer um produto enterprise, e sim apresentar um MVP bem executado, com escopo controlado, boa legibilidade e uma experiência coerente de ponta a ponta.

## Screenshots

Espaço preparado para imagens do projeto no GitHub:

- Login
- Dashboard
- Listagem de obras
- Nova obra
- Detalhe da obra com checklist

## Observação final

O ObraFlow é um projeto de portfólio para fins de estudo, demonstração e evolução técnica. O código pode servir como base para expansão futura, mas esta versão foi intencionalmente mantida simples para destacar o essencial do MVP.

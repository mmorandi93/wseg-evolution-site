# Contexto para o Claude — Wseg Evolution Orçamentos

Este projeto é um site React/Vite em português brasileiro para a Wseg Evolution, empresa de segurança eletrônica, elétrica e informática em São Carlos-SP.

## Objetivo do site

A página apresenta os serviços da empresa e permite que o visitante monte um pedido de orçamento. O formulário coleta nome, serviço, tipo de imóvel, descrição da necessidade e preferência de contato. Ao enviar, o site monta uma mensagem contextualizada e abre o WhatsApp da empresa.

## Dados comerciais que devem ser preservados

- WhatsApp e telefone: +55 16 99288-7987
- E-mail: wsegevolution@gmail.com
- Endereço: Rua Carlos Marra, 284, Jardim Tangará, São Carlos-SP, 13568-090
- Horário: segunda a sexta, das 8h às 11h30 e das 13h às 18h
- CNPJ: 59.435.355/0001-56
- Facebook: https://www.facebook.com/people/WSeg-Evolution/61571391853605/
- Avaliações: manter somente os depoimentos reais fornecidos, sem inventar novos.

## Arquivos principais

- `client/src/pages/Home.tsx`: página, navegação e lógica do formulário de orçamento.
- `client/src/index.css`: identidade visual, layout responsivo e acessibilidade.
- `client/index.html`: título, idioma e metadados SEO.
- `client/public/brand-mark.svg`: símbolo visual da marca.
- `client/public/manus-routes.json`: manifesto da rota pública.
- `package.json`: scripts e dependências.

## Regras para futuras alterações

Preserve o visual profissional e tecnológico com azul-petróleo escuro, verde-lima e verde-água. Não exponha chaves ou segredos. Mantenha links externos com `rel="noopener noreferrer"`, contraste adequado, navegação por teclado, labels nos campos, suporte mobile e respeito a `prefers-reduced-motion`.

Antes de concluir alterações, execute:

```bash
pnpm check
pnpm build:static
pnpm test
```

Não altere os dados comerciais sem confirmação explícita do proprietário.

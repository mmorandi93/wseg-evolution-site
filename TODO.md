# Entregas

- [x] Criar uma landing page responsiva em português brasileiro para a Wseg Evolution São Carlos, com hero, navegação, serviços, diferenciais, avaliações e contato.
- [x] Implementar formulário acessível de geração de orçamento com seleção de serviço, tipo de imóvel, descrição da necessidade e preferência de contato.
- [x] Montar automaticamente uma mensagem contextualizada com os dados preenchidos e abrir o WhatsApp da Wseg Evolution no número +55 16 99288-7987.
- [x] Incluir CTAs, botão flutuante do WhatsApp e links externos com noopener noreferrer.
- [x] Manter os dados comerciais fornecidos: telefone (16) 99288-7987, e-mail wsegevolution@gmail.com, endereço Rua Carlos Marra, 284, Jardim Tangará, São Carlos-SP, horário de segunda a sexta das 8h às 11h30 e das 13h às 18h, Facebook e CNPJ 59.435.355/0001-56.
- [x] Aplicar SEO básico, acessibilidade, suporte a teclado e layout otimizado para mobile, tablet e desktop.
- [x] Validar diagnóstico, build estático, testes existentes, rota principal e manifesto de rotas.

## Evidências

- `pnpm check` concluído sem erros.
- `pnpm build:static` concluído sem erros.
- `pnpm test` concluído: 2 arquivos e 8 testes aprovados.
- `GET /` respondeu HTTP 200 com HTML em pt-BR, title, description e canonical.
- `GET /manus-routes.json` respondeu HTTP 200 com a rota principal registrada.

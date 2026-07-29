# Consulta de Preços Natal/RN

Projeto de comparação de preços para hipermercados e supermercados de Natal/RN, com integração a marketplaces como Mercado Livre e uma simulação de Amazon.

## Estrutura do projeto

- `index.html`: página principal com interface de busca.
- `styles.css`: estilos responsivos e layout de comparação.
- `app.js`: lógica de pesquisa local e integração com Mercado Livre + Amazon simulado.

## Funcionalidades

- Busca por produtos em redes locais de Natal/RN.
- Integração real com Mercado Livre usando a API pública.
- Integração simulada com Amazon para demonstrar o funcionamento de múltiplas fontes.
- Comparação de preços entre fornecedores locais e marketplaces.

## Como usar

1. Execute `npm install` na raiz do projeto.
2. Execute `npm run dev`.
3. Abra o navegador em `http://127.0.0.1:3000`.
4. Digite um produto e selecione o canal de busca.

## Observações

- A integração com Mercado Livre é feita pela API pública do Mercado Livre.
- A integração com Amazon está simulada porque a API pública oficial exige credenciais e não está disponível diretamente neste projeto.
- Você pode estender o projeto adicionando mais fontes de supermercado local ou serviços de API autorizados.

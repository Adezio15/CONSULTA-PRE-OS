const genericAssociations = {
  'alimentos': ['arroz', 'feijão', 'leite', 'óleo', 'açúcar', 'massa', 'farinha', 'sal', 'pão'],
  'bebidas': ['cerveja', 'refrigerante', 'suco', 'água', 'vinho', 'cachaça'],
  'limpeza': ['detergente', 'sabão', 'desinfetante', 'limpador', 'saco de lixo', 'esponja'],
  'higiene': ['shampoo', 'condicionador', 'sabonete', 'creme dental', 'papel higiênico'],
  'carnes': ['frango', 'carne', 'bovina', 'suína', 'peixe'],
  'padaria': ['pão', 'bolo', 'croissant', 'torrada'],
  'cortador': ['cortador', 'cortadores', 'cortadeira', 'jardinagem', 'jardim', 'tesoura', 'aparador', 'aparadores'],
  'tv': ['tv', 'televisão', 'televisao', 'smart tv', 'led', 'oled', 'qled', 'plasma', 'tela'],
  'celular': ['celular', 'smartphone', 'iphone', 'android', 'samsung', 'motorola'],
  'notebook': ['notebook', 'laptop', 'computador', 'pc', 'macbook'],
  'monitor': ['monitor', 'monitores', 'tela', 'monitor led', 'monitor gamer', 'monitor lcd'],
  'geladeira': ['geladeira', 'frigobar', 'refrigerador', 'electrolux', 'brastemp'],
  'microondas': ['microondas', 'forno de microondas', 'lancheira'],
  'eletrodomesticos': ['geladeira', 'microondas', 'fogão', 'fogao', 'ar condicionado', 'lavadora', 'secadora', 'torradeira'],
  'moveis': ['cadeira', 'cadeiras', 'mesa', 'mesas', 'sofá', 'sofa', 'poltrona', 'móveis', 'moveis'],
  'supermercado': ['supermercado', 'hipermercado', 'mercearia', 'minimercado', 'loja', 'mercado']
};

const localStoreProducts = [
  { name: 'Arroz Tio João 5kg', supplier: 'Hiper Bompreço', location: 'Natal/RN', price: 29.90, tags: ['arroz', 'alimentos', 'grãos'], brand: 'Tio João', category: 'alimentos', model: '5kg', code: 'ARZ-TJ-5KG', description: 'Arroz parboilizado Tio João 5kg', keywords: ['arroz', 'parboilizado', 'Tio João', '5kg'] },
  { name: 'Feijão Carioca 1kg', supplier: 'Nordestão', location: 'Natal/RN', price: 8.99, tags: ['feijão', 'alimentos', 'leguminosas'], brand: 'Carioca', category: 'alimentos', model: '1kg', code: 'FEI-CR-1KG', description: 'Feijão carioca tipo 1', keywords: ['feijão', 'carioca', '1kg'] },
  { name: 'Leite Longa Vida 1L', supplier: 'Carrefour', location: 'Natal/RN', price: 5.49, tags: ['leite', 'alimentos', 'laticínios'], brand: 'Longa Vida', category: 'laticínios', model: '1L', code: 'LEI-LV-1L', description: 'Leite longa vida 1 litro', keywords: ['leite', 'longa vida', '1L'] },
  { name: 'Óleo de soja 900ml', supplier: 'Atacadão', location: 'Natal/RN', price: 7.99, tags: ['óleo', 'alimentos', 'cozinha'], brand: 'Soya', category: 'alimentos', model: '900ml', code: 'OLE-SO-900', description: 'Óleo de soja 900ml para cozinha', keywords: ['óleo', 'soja', 'cozinha', '900ml'] },
  { name: 'Detergente líquido 500ml', supplier: 'Supermercado Extra', location: 'Natal/RN', price: 3.49, tags: ['detergente', 'limpeza', 'casa'], brand: 'Ypê', category: 'limpeza', model: '500ml', code: 'DET-LI-500', description: 'Detergente líquido 500ml para louças', keywords: ['detergente', 'líquido', '500ml', 'limpeza'] },
  { name: 'Cerveja lata 350ml', supplier: 'Pão de Açúcar', location: 'Natal/RN', price: 4.29, tags: ['cerveja', 'bebidas', 'alimentos'], brand: 'Brahma', category: 'bebidas', model: '350ml', code: 'CERV-350', description: 'Cerveja em lata 350ml', keywords: ['cerveja', 'lata', '350ml', 'bebida'] },
  { name: 'Shampoo 350ml', supplier: 'Nordestão', location: 'Natal/RN', price: 19.99, tags: ['shampoo', 'higiene', 'beleza'], brand: 'Elseve', category: 'higiene', model: '350ml', code: 'SHA-350', description: 'Shampoo 350ml para cabelos', keywords: ['shampoo', 'cabelo', 'higiene', 'beleza'] },
  { name: 'Papel higiênico 4 rolos', supplier: 'Hiper Bompreço', location: 'Natal/RN', price: 12.50, tags: ['papel higiênico', 'higiene', 'banheiro'], brand: 'Neve', category: 'higiene', model: '4 rolos', code: 'PAP-4R', description: 'Pacote de papel higiênico com 4 rolos', keywords: ['papel', 'higiênico', '4 rolos', 'banheiro'] },
  { name: 'Cortador de grama elétrico 500W', supplier: 'Hiper Bompreço', location: 'Natal/RN', price: 249.90, tags: ['cortador', 'jardinagem', 'jardim'], brand: 'Trapp', category: 'jardinagem', model: '500W', code: 'CGR-500', description: 'Cortador de grama elétrico 500W', keywords: ['cortador', 'grama', 'elétrico', '500W'] },
  { name: 'Cortador de unha elétrico', supplier: 'Nordestão', location: 'Natal/RN', price: 34.90, tags: ['cortador', 'higiene', 'beleza'], brand: 'Mondial', category: 'higiene', model: 'eletrônico', code: 'CUN-ELE', description: 'Cortador de unha elétrico', keywords: ['cortador', 'unha', 'elétrico'] },
  { name: 'Aparador de grama manual', supplier: 'Supermercado Extra', location: 'Natal/RN', price: 99.90, tags: ['aparador', 'jardinagem', 'jardim'], brand: 'Vonder', category: 'jardinagem', model: 'manual', code: 'APR-MAN', description: 'Aparador de grama manual para jardim', keywords: ['aparador', 'grama', 'manual'] },
  { name: 'Smartphone Android 128GB', supplier: 'Carrefour', location: 'Natal/RN', price: 1499.90, tags: ['celular', 'smartphone', 'android', 'eletrônicos'], brand: 'Samsung', category: 'celular', model: '128GB', code: 'CEL-SAM-A1', description: 'Smartphone Android 128GB Samsung', keywords: ['celular', 'smartphone', 'Android', 'Samsung', '128GB'] },
  { name: 'Smartphone Apple iPhone 14 128GB', supplier: 'Hiper Bompreço', location: 'Natal/RN', price: 3999.90, tags: ['celular', 'iphone', 'apple', 'smartphone'], brand: 'Apple', category: 'celular', model: 'iPhone 14 128GB', code: 'CEL-APL-14', description: 'iPhone 14 128GB', keywords: ['celular', 'iPhone', 'Apple', '128GB'] },
  { name: 'Samsung Galaxy A14 64GB', supplier: 'Nordestão', location: 'Natal/RN', price: 1399.90, tags: ['celular', 'samsung', 'android', 'smartphone'], brand: 'Samsung', category: 'celular', model: 'Galaxy A14 64GB', code: 'CEL-SAM-A14', description: 'Samsung Galaxy A14 64GB', keywords: ['celular', 'Samsung', 'Galaxy', 'A14', '64GB'] },
  { name: 'Cadeira Gamer Ajustável com Apoio Lombar', supplier: 'Nordestão', location: 'Natal/RN', price: 699.90, tags: ['cadeira', 'gamer', 'móveis', 'escritório'], brand: 'DXRacer', category: 'moveis', model: 'Gamer Ajustável', code: 'CAD-DXR-GAMER', description: 'Cadeira gamer ajustável com apoio lombar', keywords: ['cadeira', 'gamer', 'apoiolombar', 'escritório'] },
  { name: 'Cadeira Escritório Ergonômica', supplier: 'Carrefour', location: 'Natal/RN', price: 499.90, tags: ['cadeira', 'escritório', 'ergonômica', 'móveis'], brand: 'OfficePro', category: 'moveis', model: 'Ergonômica', code: 'CAD-OFP-ERG', description: 'Cadeira de escritório ergonômica com rodízios', keywords: ['cadeira', 'escritório', 'ergonômica', 'rodízios'] },
  { name: 'Monitor LCD 24" Full HD', supplier: 'Nordestão', location: 'Natal/RN', price: 799.90, tags: ['monitor', 'tela', 'eletrônicos', 'full hd'], brand: 'AOC', category: 'monitor', model: '24" Full HD', code: 'MON-AOC-24', description: 'Monitor LCD 24" Full HD para computador', keywords: ['monitor', 'computador', '24"', 'Full HD'] },
  { name: 'Smart TV LED 43"', supplier: 'Carrefour', location: 'Natal/RN', price: 1299.90, tags: ['tv', 'smart tv', 'eletrônicos', 'tela'], brand: 'Philco', category: 'tv', model: '43 polegadas', code: 'TV-PHI-43', description: 'Smart TV LED 43 polegadas', keywords: ['tv', 'smart tv', 'LED', '43'] },
  { name: 'Televisão 32" HD', supplier: 'Hiper Bompreço', location: 'Natal/RN', price: 899.90, tags: ['tv', 'televisão', 'eletrônicos'], brand: 'LG', category: 'tv', model: '32 polegadas', code: 'TV-LG-32', description: 'Televisão HD 32 polegadas', keywords: ['tv', 'televisão', '32', 'HD'] },
  { name: 'Geladeira Frost Free 340L', supplier: 'Atacadão', location: 'Natal/RN', price: 2399.90, tags: ['geladeira', 'eletrodomésticos', 'eletrônicos'], brand: 'Brastemp', category: 'geladeira', model: 'Frost Free 340L', code: 'GEL-BRA-340', description: 'Geladeira Frost Free 340 litros', keywords: ['geladeira', 'Frost Free', '340L'] }
];
localStoreProducts.forEach(item => {
  item.link = getProductLink(item);
  item.linkType = getLinkType(item);
  item.resultType = 'local';
});

const amazonMockProducts = [
  { name: 'Arroz Tio João 5kg', supplier: 'Amazon', location: 'Brasil (simulado)', price: 33.90, tags: ['arroz', 'alimentos'], brand: 'Tio João', category: 'alimentos', model: '5kg', code: 'ARZ-TJ-5KG-AMZ', description: 'Arroz parboilizado Tio João 5kg via Amazon', keywords: ['arroz', 'Tio João', '5kg'], link: 'https://www.amazon.com.br/s?k=Arroz+Tio+Jo%C3%A3o+5kg' },
  { name: 'Feijão Carioca 1kg', supplier: 'Amazon', location: 'Brasil (simulado)', price: 9.99, tags: ['feijão', 'alimentos'], brand: 'Carioca', category: 'alimentos', model: '1kg', code: 'FEI-CR-1KG-AMZ', description: 'Feijão carioca 1kg via Amazon', keywords: ['feijão', 'carioca', '1kg'], link: 'https://www.amazon.com.br/s?k=Feij%C3%A3o+Carioca+1kg' },
  { name: 'Leite Longa Vida 1L', supplier: 'Amazon', location: 'Brasil (simulado)', price: 5.99, tags: ['leite', 'alimentos'], brand: 'Longa Vida', category: 'laticínios', model: '1L', code: 'LEI-LV-1L-AMZ', description: 'Leite longa vida 1 litro via Amazon', keywords: ['leite', 'Longa Vida', '1L'], link: 'https://www.amazon.com.br/s?k=Leite+Longa+Vida+1L' },
  { name: 'Kit shampoo e condicionador', supplier: 'Amazon', location: 'Brasil (simulado)', price: 45.90, tags: ['shampoo', 'higiene', 'beleza'], brand: 'Dove', category: 'higiene', model: 'kit', code: 'SHA-KIT-AMZ', description: 'Kit shampoo e condicionador', keywords: ['shampoo', 'condicionador', 'kit'], link: 'https://www.amazon.com.br/s?k=Kit+shampoo+e+condicionador' },
  { name: 'Cortador de grama manual', supplier: 'Amazon', location: 'Brasil (simulado)', price: 119.90, tags: ['cortador', 'jardinagem', 'jardim'], brand: 'Vonder', category: 'jardinagem', model: 'manual', code: 'CGR-MAN-AMZ', description: 'Cortador de grama manual', keywords: ['cortador', 'grama', 'manual'], link: 'https://www.amazon.com.br/s?k=Cortador+de+grama+manual' },
  { name: 'Smartphone Android 128GB', supplier: 'Amazon', location: 'Brasil (simulado)', price: 1599.90, tags: ['celular', 'smartphone', 'android', 'eletrônicos'], brand: 'Motorola', category: 'celular', model: 'Android 128GB', code: 'CEL-MOT-128', description: 'Smartphone Android 128GB via Amazon', keywords: ['celular', 'Android', '128GB'], link: 'https://www.amazon.com.br/s?k=Smartphone+Android+128GB' },
  { name: 'Apple iPhone SE 64GB', supplier: 'Amazon', location: 'Brasil (simulado)', price: 2199.90, tags: ['celular', 'iphone', 'apple', 'smartphone'], brand: 'Apple', category: 'celular', model: 'iPhone SE 64GB', code: 'CEL-APL-SE', description: 'iPhone SE 64GB via Amazon', keywords: ['iPhone', 'Apple', '64GB'], link: 'https://www.amazon.com.br/s?k=Apple+iPhone+SE+64GB' },
  { name: 'Samsung Galaxy S23 128GB', supplier: 'Amazon', location: 'Brasil (simulado)', price: 2899.90, tags: ['celular', 'samsung', 'android', 'smartphone'], brand: 'Samsung', category: 'celular', model: 'Galaxy S23 128GB', code: 'CEL-SAM-S23', description: 'Samsung Galaxy S23 128GB via Amazon', keywords: ['Samsung', 'Galaxy', 'S23', '128GB'], link: 'https://www.amazon.com.br/s?k=Samsung+Galaxy+S23+128GB' },
  { name: 'Smart TV 50" 4K', supplier: 'Amazon', location: 'Brasil (simulado)', price: 1799.90, tags: ['tv', 'smart tv', '4k', 'tela'], brand: 'Samsung', category: 'tv', model: '50" 4K', code: 'TV-SAM-50', description: 'Smart TV 50" 4K via Amazon', keywords: ['smart tv', '4K', '50 polegadas'], link: 'https://www.amazon.com.br/s?k=Smart+TV+50+4K' },
  { name: 'Notebook 15" i5', supplier: 'Amazon', location: 'Brasil (simulado)', price: 2899.90, tags: ['notebook', 'computador', 'eletrônicos'], brand: 'Dell', category: 'notebook', model: '15" i5', code: 'NOTE-DEL-15', description: 'Notebook 15" Intel i5 via Amazon', keywords: ['notebook', 'i5', '15 polegadas'], link: 'https://www.amazon.com.br/s?k=Notebook+15+i5' },
  { name: 'Cadeira Gamer Preta', supplier: 'Amazon', location: 'Brasil (simulado)', price: 549.90, tags: ['cadeira', 'gamer', 'móveis', 'escritório'], brand: 'ThunderX3', category: 'moveis', model: 'Gamer Preta', code: 'CAD-TX3-GAMER', description: 'Cadeira gamer preta com apoio para cabeça', keywords: ['cadeira', 'gamer', 'móveis', 'apoio cabeça'], link: 'https://www.amazon.com.br/dp/B08XYZ' }
];
amazonMockProducts.forEach(item => item.resultType = 'simulado');

const otherMarketplaceProducts = [
  { name: 'Arroz Tio João 5kg', supplier: 'Magazine Luiza', location: 'Online', price: 32.50, tags: ['arroz', 'alimentos'], brand: 'Tio João', category: 'alimentos', model: '5kg', code: 'ARZ-TJ-5KG-ML', description: 'Arroz Tio João 5kg via Magazine Luiza', keywords: ['arroz', 'Tio João', '5kg'], link: 'https://www.magazineluiza.com.br/busca/arroz+tiO+joao+5kg' },
  { name: 'Leite Longa Vida 1L', supplier: 'Mercado Pago Stores', location: 'Online', price: 5.79, tags: ['leite', 'alimentos'], brand: 'Longa Vida', category: 'laticínios', model: '1L', code: 'LEI-LV-1L-MP', description: 'Leite Longa Vida 1L via Mercado Pago', keywords: ['leite', 'Longa Vida', '1L'], link: 'https://www.mercadopago.com.br/busca/leite+longa+vida+1l' },
  { name: 'Detergente líquido 500ml', supplier: 'Carrefour Online', location: 'Online', price: 3.29, tags: ['detergente', 'limpeza'], brand: 'Ypê', category: 'limpeza', model: '500ml', code: 'DET-LI-500-CR', description: 'Detergente líquido 500ml via Carrefour', keywords: ['detergente', 'limpeza', '500ml'], link: 'https://www.carrefour.com.br/search?q=detergente+liquido+500ml' },
  { name: 'Cortador de unha profissional', supplier: 'Magazine Luiza', location: 'Online', price: 27.90, tags: ['cortador', 'higiene', 'beleza'], brand: 'Mondial', category: 'higiene', model: 'profissional', code: 'CUN-PRO-ML', description: 'Cortador de unha profissional via Magazine Luiza', keywords: ['cortador', 'unha', 'profissional'], link: 'https://www.magazineluiza.com.br/busca/cortador+de+unha+profissional' },
  { name: 'iPhone 13 128GB', supplier: 'Magazine Luiza', location: 'Online', price: 2499.90, tags: ['celular', 'iphone', 'apple', 'smartphone'], brand: 'Apple', category: 'celular', model: 'iPhone 13 128GB', code: 'CEL-APL-13', description: 'Apple iPhone 13 128GB via Magazine Luiza', keywords: ['iPhone', 'Apple', '13', '128GB'], link: 'https://www.magazineluiza.com.br/busca/iphone+13+128gb' },
  { name: 'Samsung Galaxy A34 128GB', supplier: 'Magazine Luiza', location: 'Online', price: 1799.90, tags: ['celular', 'samsung', 'android', 'smartphone'], brand: 'Samsung', category: 'celular', model: 'Galaxy A34 128GB', code: 'CEL-SAM-A34', description: 'Samsung Galaxy A34 128GB via Magazine Luiza', keywords: ['Samsung', 'Galaxy', 'A34', '128GB'], link: 'https://www.magazineluiza.com.br/busca/samsung+galaxy+a34+128gb' },
  { name: 'Televisão Smart TV 43"', supplier: 'Magazine Luiza', location: 'Online', price: 1399.90, tags: ['tv', 'smart tv', 'televisão'], brand: 'Philco', category: 'tv', model: '43"', code: 'TV-PHI-43-ML', description: 'Televisão Smart TV 43" via Magazine Luiza', keywords: ['televisão', 'smart tv', '43'], link: 'https://www.magazineluiza.com.br/busca/smart+tv+43' },
  { name: 'Ar Condicionado 9000 BTUs', supplier: 'Magazine Luiza', location: 'Online', price: 1649.90, tags: ['ar condicionado', 'eletrodomésticos', 'eletrônicos'], brand: 'Springer', category: 'eletrodomésticos', model: '9000 BTUs', code: 'AC-SPR-9000', description: 'Ar Condicionado 9000 BTUs via Magazine Luiza', keywords: ['ar condicionado', '9000 BTUs'], link: 'https://www.magazineluiza.com.br/busca/ar+condicionado+9000+BTUs' },
  { name: 'Cadeira de Escritório com Rodízios', supplier: 'Magazine Luiza', location: 'Online', price: 469.90, tags: ['cadeira', 'escritório', 'móveis'], brand: 'OfficePro', category: 'moveis', model: 'Rodízios', code: 'CAD-OFP-ERGO-ML', description: 'Cadeira de escritório ergonômica com rodízios', keywords: ['cadeira', 'escritório', 'ergonômica', 'rodízios'], link: 'https://www.magazineluiza.com.br/busca/cadeira+escritório+ergonômica' }
];
otherMarketplaceProducts.forEach(item => item.resultType = 'simulado');

const mercadoLivreMockProducts = [
  { name: 'Smartphone Samsung Galaxy A14 64GB', supplier: 'Mercado Livre (simulado)', location: 'Brasil', price: 1299.90, tags: ['celular', 'samsung', 'android', 'smartphone'], brand: 'Samsung', category: 'celular', model: 'Galaxy A14 64GB', code: 'MLB-A14-64', description: 'Samsung Galaxy A14 64GB via Mercado Livre', keywords: ['Samsung', 'Galaxy', 'A14', '64GB'], link: 'https://www.mercadolivre.com.br/smartphone-samsung-galaxy-a14-64gb' },
  { name: 'Apple iPhone 14 128GB', supplier: 'Mercado Livre (simulado)', location: 'Brasil', price: 3799.90, tags: ['celular', 'iphone', 'apple', 'smartphone'], brand: 'Apple', category: 'celular', model: 'iPhone 14 128GB', code: 'MLB-IP14-128', description: 'Apple iPhone 14 128GB via Mercado Livre', keywords: ['Apple', 'iPhone', '14', '128GB'], link: 'https://www.mercadolivre.com.br/apple-iphone-14-128gb' },
  { name: 'Xiaomi Redmi Note 12', supplier: 'Mercado Livre (simulado)', location: 'Brasil', price: 1599.90, tags: ['celular', 'xiaomi', 'android', 'smartphone'], brand: 'Xiaomi', category: 'celular', model: 'Redmi Note 12', code: 'MLB-XIA-N12', description: 'Xiaomi Redmi Note 12 via Mercado Livre', keywords: ['Xiaomi', 'Redmi', 'Note 12'], link: 'https://www.mercadolivre.com.br/xiaomi-redmi-note-12' },
  { name: 'Samsung Galaxy S23 128GB', supplier: 'Mercado Livre (simulado)', location: 'Brasil', price: 2899.90, tags: ['celular', 'samsung', 'android', 'smartphone'], brand: 'Samsung', category: 'celular', model: 'Galaxy S23 128GB', code: 'MLB-SAM-S23', description: 'Samsung Galaxy S23 128GB via Mercado Livre', keywords: ['Samsung', 'Galaxy', 'S23', '128GB'], link: 'https://www.mercadolivre.com.br/samsung-galaxy-s23-128gb' },
  { name: 'iPhone 13 128GB', supplier: 'Mercado Livre (simulado)', location: 'Brasil', price: 2499.90, tags: ['celular', 'iphone', 'apple', 'smartphone'], brand: 'Apple', category: 'celular', model: 'iPhone 13 128GB', code: 'MLB-APL-13', description: 'Apple iPhone 13 128GB via Mercado Livre', keywords: ['Apple', 'iPhone', '13', '128GB'], link: 'https://www.mercadolivre.com.br/apple-iphone-13-128gb' },
  { name: 'Smart TV 50" 4K', supplier: 'Mercado Livre (simulado)', location: 'Brasil', price: 1699.90, tags: ['tv', 'smart tv', 'tela'], brand: 'LG', category: 'tv', model: '50" 4K', code: 'MLB-LG-50', description: 'Smart TV 50" 4K via Mercado Livre', keywords: ['TV', '4K', '50 polegadas'], link: 'https://www.mercadolivre.com.br/smart-tv-50-4k' },
  { name: 'Notebook 15" Intel Core i5', supplier: 'Mercado Livre (simulado)', location: 'Brasil', price: 2799.90, tags: ['notebook', 'computador', 'laptop', 'intel', 'i5'], brand: 'Dell', category: 'notebook', model: '15" i5', code: 'MLB-DEL-N15I5', description: 'Notebook Intel Core i5 15" via Mercado Livre', keywords: ['notebook', 'computador', 'laptop', 'i5', '15 polegadas'], link: 'https://www.mercadolivre.com.br/notebook-intel-core-i5-15' },
  { name: 'Notebook Gamer 16" Ryzen 5', supplier: 'Mercado Livre (simulado)', location: 'Brasil', price: 3199.90, tags: ['notebook', 'computador', 'gamer', 'ryzen', '16 polegadas'], brand: 'Acer', category: 'notebook', model: '16" Ryzen 5', code: 'MLB-ACR-N16R5', description: 'Notebook Gamer 16" Ryzen 5 via Mercado Livre', keywords: ['notebook', 'gamer', 'computador', 'Ryzen 5', '16 polegadas'], link: 'https://www.mercadolivre.com.br/notebook-gamer-16-ryzen-5' },
  { name: 'Computador Desktop Gamer', supplier: 'Mercado Livre (simulado)', location: 'Brasil', price: 4599.90, tags: ['computador', 'desktop', 'gamer', 'pc'], brand: 'Avell', category: 'computador', model: 'Gamer', code: 'MLB-AVELL-GAMER', description: 'Computador Desktop Gamer via Mercado Livre', keywords: ['computador', 'desktop', 'gamer', 'pc'], link: 'https://www.mercadolivre.com.br/computador-desktop-gamer' },
  { name: 'Monitor Gamer 24" Full HD', supplier: 'Mercado Livre (simulado)', location: 'Brasil', price: 899.90, tags: ['monitor', 'tela', 'gamer', 'full hd'], brand: 'AOC', category: 'monitor', model: '24" Full HD', code: 'MLB-AOC-M24', description: 'Monitor Gamer 24" Full HD via Mercado Livre', keywords: ['monitor', 'gamer', '24 polegadas', 'Full HD'], link: 'https://www.mercadolivre.com.br/monitor-gamer-24-full-hd' },
  { name: 'Monitor LED 27" Full HD', supplier: 'Mercado Livre (simulado)', location: 'Brasil', price: 1049.90, tags: ['monitor', 'tela', 'full hd', 'led'], brand: 'Samsung', category: 'monitor', model: '27" Full HD', code: 'MLB-SAM-M27', description: 'Monitor LED 27" Full HD via Mercado Livre', keywords: ['monitor', '27 polegadas', 'Full HD', 'LED'], link: 'https://www.mercadolivre.com.br/monitor-led-27-full-hd' },
  { name: 'Monitor Ultrawide 29"', supplier: 'Mercado Livre (simulado)', location: 'Brasil', price: 1299.90, tags: ['monitor', 'tela', 'ultrawide'], brand: 'LG', category: 'monitor', model: '29" Ultrawide', code: 'MLB-LG-M29', description: 'Monitor Ultrawide 29" via Mercado Livre', keywords: ['monitor', 'ultrawide', '29 polegadas'], link: 'https://www.mercadolivre.com.br/monitor-ultrawide-29' },
  { name: 'Cadeira Gamer com Apoio de Braço', supplier: 'Mercado Livre (simulado)', location: 'Brasil', price: 629.90, tags: ['cadeira', 'gamer', 'móveis', 'escritório'], brand: 'ThunderX3', category: 'moveis', model: 'Gamer Apoio', code: 'MLB-TX3-CAD', description: 'Cadeira Gamer com apoio de braço via Mercado Livre', keywords: ['cadeira', 'gamer', 'móveis', 'apoio de braço'], link: 'https://www.mercadolivre.com.br/cadeira-gamer-com-apoio-de-braco' },
  { name: 'Cadeira de Escritório Ergonômica', supplier: 'Mercado Livre (simulado)', location: 'Brasil', price: 529.90, tags: ['cadeira', 'escritório', 'ergonômica', 'móveis'], brand: 'OfficePro', category: 'moveis', model: 'Ergonômica', code: 'MLB-OFP-CAD', description: 'Cadeira de Escritório Ergonômica via Mercado Livre', keywords: ['cadeira', 'escritório', 'ergonômica'], link: 'https://www.mercadolivre.com.br/cadeira-de-escritorio-ergonomica' }
];
mercadoLivreMockProducts.forEach(item => item.resultType = 'simulado');

const allSuggestionOptions = Array.from(new Set([
  ...localStoreProducts.map(item => item.name),
  ...amazonMockProducts.map(item => item.name),
  ...otherMarketplaceProducts.map(item => item.name),
  ...mercadoLivreMockProducts.map(item => item.name),
  ...Object.keys(genericAssociations),
  ...Object.values(genericAssociations).flat()
])).sort((a, b) => a.localeCompare(b, 'pt-BR'));

const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const resultsBody = document.getElementById('resultsBody');
const sourceSelect = document.getElementById('sourceSelect');
const statusElement = document.getElementById('status');
const reasonElement = document.getElementById('searchReason');
const suggestionsContainer = document.getElementById('suggestionsContainer');
let apiErrorMessage = '';

function setStatus(message) {
  statusElement.textContent = message;
}

function setReason(message) {
  reasonElement.textContent = message || '';
}

function formatCurrency(value) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function renderSuggestionItems(query) {
  const term = normalizeText(query);
  if (!term) {
    suggestionsContainer.style.display = 'none';
    return;
  }

  const filtered = allSuggestionOptions
    .filter(option => normalizeText(option).includes(term))
    .slice(0, 8);

  if (filtered.length === 0) {
    suggestionsContainer.style.display = 'none';
    return;
  }

  suggestionsContainer.innerHTML = filtered
    .map(item => `<div class="suggestion-item" data-value="${item}">${item}</div>`)
    .join('');
  suggestionsContainer.style.display = 'block';
}

function hideSuggestions() {
  suggestionsContainer.style.display = 'none';
}

function selectSuggestion(value) {
  searchInput.value = value;
  hideSuggestions();
  searchProducts();
}

function isValidHttpUrl(value) {
  return typeof value === 'string' && /^https?:\/\//i.test(value);
}

function getProductLink(item) {
  if (item.link && isValidHttpUrl(item.link)) {
    return item.link;
  }

  const supplier = normalizeText(item.supplier || '');
  const productQuery = encodeURIComponent(item.name || 'produto');

  if (supplier.includes('mercado livre')) {
    return `https://lista.mercadolivre.com.br/${productQuery}`;
  }

  if (supplier.includes('amazon')) {
    return `https://www.amazon.com.br/s?k=${productQuery}`;
  }

  if (supplier.includes('magazine luiza') || supplier.includes('magazineluiza') || supplier.includes('magalu')) {
    return `https://www.magazineluiza.com.br/busca/${productQuery}`;
  }

  if (supplier.includes('carrefour')) {
    return `https://www.carrefour.com.br/search?q=${productQuery}`;
  }

  if (supplier.includes('atacadao') || supplier.includes('atacadão') || supplier.includes('atacad')) {
    return `https://www.atacadao.com.br/busca?q=${productQuery}`;
  }

  if (supplier.includes('pao de acucar') || supplier.includes('pão de açúcar') || supplier.includes('pao de açúcar')) {
    return `https://www.paodeacucar.com/busca?q=${productQuery}`;
  }

  if (supplier.includes('hiper bompreco') || supplier.includes('bompreço') || supplier.includes('bompreco')) {
    return `https://www.bompreco.com.br/search?q=${productQuery}`;
  }

  if (supplier.includes('nordestao')) {
    return `https://www.nordestao.com.br/busca?q=${productQuery}`;
  }

  if (supplier.includes('extra')) {
    return `https://www.extra.com.br/busca?q=${productQuery}`;
  }

  if (supplier.includes('mercado pago')) {
    return `https://www.mercadopago.com.br/busca/${productQuery}`;
  }

  return null;
}

function getLinkType(item) {
  if (!item.link || !isValidHttpUrl(item.link)) {
    return 'none';
  }

  const url = item.link.toLowerCase();
  if (url.includes('/search?') || url.includes('/s?k=') || url.includes('/busca/') || url.includes('lista.mercadolivre.com.br')) {
    return 'search';
  }

  return 'direct';
}

function getOfficialProductLink(item) {
  const url = item.permalink || item.product_url || item.url || item.link;
  return isValidHttpUrl(url) ? url : null;
}

function getLowestPricePerProductPerSupplier(items) {
  const best = new Map();

  items.forEach(item => {
    const key = `${item.name.toLowerCase()}|${item.supplier.toLowerCase()}`;
    const existing = best.get(key);
    if (!existing || item.price < existing.price) {
      best.set(key, item);
    }
  });

  return Array.from(best.values());
}

function renderResults(items) {
  if (items.length === 0) {
    resultsBody.innerHTML = '<tr><td colspan="5">Nenhum produto encontrado.</td></tr>';
    return;
  }

  resultsBody.innerHTML = items.map(item => {
    const link = item.link && isValidHttpUrl(item.link) ? item.link : null;
    const linkType = item.linkType || getLinkType(item);
    const typeLabel = item.resultType
      ? item.resultType.charAt(0).toUpperCase() + item.resultType.slice(1)
      : 'Desconhecido';

    let linkHtml = '<span class="no-link">Sem link disponível</span>';
    if (link) {
      const buttonText = linkType === 'search'
        ? 'Pesquisar na loja'
        : 'Ver';
      const titleText = linkType === 'search'
        ? 'Link de busca; não é página direta do produto.'
        : 'Link direto para o produto.';
      linkHtml = `<a href="${link}" target="_blank" rel="noopener noreferrer" title="${titleText}">${buttonText}</a>`;
    }

    return `
      <tr>
        <td>${item.name}</td>
        <td>
          <strong>${item.supplier}</strong>
          ${item.location ? `<span class="location">${item.location}</span>` : ''}
        </td>
        <td>${typeLabel}</td>
        <td>${formatCurrency(item.price)}</td>
        <td>${linkHtml}</td>
      </tr>
    `;
  }).join('');
}

function normalizeText(value) {
  return value
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[–—-]/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeToken(token) {
  const base = normalizeText(token);
  const forms = new Set([base]);

  if (base.endsWith('es') && base.length > 4) {
    forms.add(base.slice(0, -2));
  }

  if (base.endsWith('s') && base.length > 3) {
    forms.add(base.slice(0, -1));
  }

  return Array.from(forms).filter(Boolean);
}

function getAssociatedTerms(query) {
  const tokens = query
    .split(/\s+/)
    .map(normalizeText)
    .filter(Boolean);

  const terms = new Set(tokens);

  tokens.forEach(token => {
    const matches = Object.entries(genericAssociations).filter(([key, association]) => {
      const normalizedKey = normalizeText(key);
      return normalizedKey === token || association.some(alias => normalizeText(alias) === token);
    });

    const categoriesToExpand = matches.length > 0
      ? matches
      : Object.entries(genericAssociations).filter(([key, association]) => {
          const normalizedKey = normalizeText(key);
          return normalizedKey.includes(token)
            || token.includes(normalizedKey)
            || association.some(alias => {
              const normalizedAlias = normalizeText(alias);
              return normalizedAlias.includes(token) || token.includes(normalizedAlias);
            });
        });

    categoriesToExpand.forEach(([key, association]) => {
      const normalizedKey = normalizeText(key);
      terms.add(normalizedKey);
      association.forEach(alias => terms.add(normalizeText(alias)));
    });
  });

  return Array.from(terms);
}

function getExactCategoryKeys(query) {
  const tokens = query
    .split(/\s+/)
    .map(normalizeText)
    .filter(Boolean);

  const categories = new Set();

  tokens.forEach(token => {
    Object.entries(genericAssociations).forEach(([key, association]) => {
      const normalizedKey = normalizeText(key);
      if (normalizedKey === token || association.some(alias => normalizeText(alias) === token)) {
        categories.add(key);
      }
    });
  });

  return Array.from(categories);
}

function getSearchTerms(query) {
  const exactCategories = getExactCategoryKeys(query);
  const terms = new Set();

  if (exactCategories.length > 0) {
    exactCategories.forEach(category => {
      terms.add(normalizeText(category));
      genericAssociations[category].forEach(alias => terms.add(normalizeText(alias)));
    });
  } else {
    getAssociatedTerms(query).forEach(term => terms.add(normalizeText(term)));
  }

  const queryTokens = normalizeText(query).split(/\s+/).filter(Boolean);
  queryTokens.forEach(token => {
    normalizeToken(token).forEach(form => terms.add(form));
  });

  return Array.from(terms);
}

function buildSearchText(item) {
  return normalizeText([
    item.name,
    item.description,
    item.brand,
    item.model,
    item.category,
    item.code,
    item.supplier,
    item.location,
    ...(item.tags || []),
    ...(item.keywords || [])
  ].join(' '));
}

function getSearchTokens(query) {
  const queryTokens = normalizeText(query).split(/\s+/).filter(Boolean);
  const tokens = new Set();

  queryTokens.forEach(token => {
    normalizeToken(token).forEach(form => tokens.add(form));
  });

  getSearchTerms(query).forEach(term => {
    normalizeToken(term).forEach(form => tokens.add(form));
  });

  return Array.from(tokens);
}

function getQueryTokens(query) {
  return normalizeText(query)
    .split(/\s+/)
    .filter(Boolean)
    .flatMap(token => normalizeToken(token));
}

function itemMatchesAllQueryTokens(item, query) {
  const searchText = buildSearchText(item);
  const queryTokens = normalizeText(query).split(/\s+/).filter(Boolean);

  return queryTokens.every(token => {
    return normalizeToken(token).some(form => searchText.includes(form));
  });
}

function scoreProduct(item, query) {
  const searchText = buildSearchText(item);
  const normalizedQuery = normalizeText(query);
  const queryTokens = normalizeText(query).split(/\s+/).filter(Boolean);
  const searchTokens = getSearchTokens(query);

  let score = 0;

  if (normalizedQuery && searchText.includes(normalizedQuery)) {
    score += 40;
  }

  let matchedTokens = 0;
  searchTokens.forEach(token => {
    if (token && searchText.includes(token)) {
      matchedTokens += 1;
    }
  });

  if (queryTokens.length > 0 && matchedTokens >= queryTokens.length) {
    score += 30;
  }

  score += matchedTokens * 8;

  const nameText = normalizeText(item.name || '');
  const brandText = normalizeText(item.brand || '');
  const modelText = normalizeText(item.model || '');
  const categoryText = normalizeText(item.category || '');

  searchTokens.forEach(token => {
    if (!token) return;
    if (nameText.includes(token)) {
      score += 3;
    } else if (brandText.includes(token) || modelText.includes(token)) {
      score += 2;
    } else if (categoryText.includes(token)) {
      score += 1;
    }
  });

  return score;
}

function filterAndRankProducts(items, query) {
  const queryTokenCount = normalizeText(query).split(/\s+/).filter(Boolean).length;

  const results = items
    .filter(item => queryTokenCount === 0 || itemMatchesAllQueryTokens(item, query))
    .map(item => ({ ...item, score: scoreProduct(item, query) }))
    .filter(item => item.score > 0);

  return results.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.price - b.price;
  });
}

function filterProducts(items, query) {
  return filterAndRankProducts(items, query);
}

function filterRemoteResults(items, query) {
  return filterAndRankProducts(items, query);
}

function getSearchAdvice(query) {
  const normalizedQuery = normalizeText(query);
  const matchingCategories = Object.keys(genericAssociations).filter(key => {
    const normalizedKey = normalizeText(key);
    return normalizedKey.includes(normalizedQuery)
      || normalizedQuery.includes(normalizedKey)
      || genericAssociations[key].some(alias => normalizeText(alias).includes(normalizedQuery) || normalizedQuery.includes(normalizeText(alias)));
  });

  if (matchingCategories.length > 0) {
    const related = new Set();
    matchingCategories.forEach(category => {
      genericAssociations[category].forEach(alias => related.add(alias));
    });
    return `Termos relacionados: ${Array.from(related).slice(0, 8).join(', ')}.`;
  }

  return 'Nenhum produto cadastrado corresponde a este termo. Tente palavras mais específicas ou termos relacionados como arroz, shampoo, tv, detergente.';
}

async function fetchMercadoLivre(query) {
  apiErrorMessage = '';
  try {
    const url = `https://api.mercadolibre.com/sites/MLB/search?q=${encodeURIComponent(query)}&limit=6`;
    console.log('Mercado Livre URL:', url);
    const response = await fetch(url);
    console.log('Mercado Livre response status:', response.status);
    if (!response.ok) {
      throw new Error(`Erro ao consultar Mercado Livre: status ${response.status}`);
    }

    const data = await response.json();
    const results = data.results.map(item => {
      const officialLink = getOfficialProductLink(item);
      const fallbackSearch = getProductLink({ supplier: 'Mercado Livre', name: item.title });
      return {
        name: item.title,
        supplier: 'Mercado Livre',
        location: item.address?.state_name || 'Brasil',
        price: item.price,
        resultType: 'real',
        link: officialLink || fallbackSearch,
        linkType: officialLink ? 'direct' : (fallbackSearch ? 'search' : 'none'),
        tags: [
          ...normalizeText(item.title).split(' '),
          'mercado livre'
        ]
      };
    });

    console.log('Mercado Livre received products:', results.length);
    const filtered = filterRemoteResults(results, query);
    if (filtered.length > 0) {
      return filtered;
    }

    apiErrorMessage = 'Mercado Livre retornou resultados, mas nenhum item correspondeu ao filtro. Nenhum anúncio direto foi encontrado.';
    return filterProducts(mercadoLivreMockProducts, query);
  } catch (error) {
    console.error('Mercado Livre error:', error);
    apiErrorMessage = 'Mercado Livre indisponível no momento. Exibindo resultados alternativos filtrados.';
    return filterProducts(mercadoLivreMockProducts, query);
  }
}

function fetchAmazonMock(query) {
  return Promise.resolve(filterProducts(amazonMockProducts, query));
}

function fetchOtherMarketplaceMock(query) {
  return filterProducts(otherMarketplaceProducts, query);
}

async function searchProducts() {
  apiErrorMessage = '';
  const rawQuery = searchInput.value.trim();
  const query = rawQuery.replace(/\s+/g, ' ');
  const source = sourceSelect.value;

  if (query.length === 0) {
    setStatus('Digite um produto para buscar preços.');
    setReason('');
    renderResults([]);
    return;
  }

  setStatus('Buscando preços...');
  setReason('');
  const results = [];

  console.log('Search query:', query);

  if (source === 'all' || source === 'local') {
    const localResults = filterProducts(localStoreProducts, query);
    console.log('Local results count:', localResults.length);
    results.push(...localResults);
  }

  if (source === 'all' || source === 'mercadolivre') {
    setStatus('Consultando Mercado Livre...');
    const mlResults = await fetchMercadoLivre(query);
    console.log('Mercado Livre returned count:', mlResults.length);
    results.push(...mlResults);
  }

  if (source === 'all' || source === 'amazon') {
    const amazonResults = await fetchAmazonMock(query);
    console.log('Amazon mock returned count:', amazonResults.length);
    results.push(...amazonResults);
  }

  if (source === 'all') {
    const otherResults = fetchOtherMarketplaceMock(query);
    console.log('Other marketplace returned count:', otherResults.length);
    results.push(...otherResults);
  }

  if (results.length === 0) {
    setStatus(`Nenhum preço encontrado para "${query}".`);
    setReason(`${apiErrorMessage ? apiErrorMessage + ' ' : ''}${getSearchAdvice(query)}`);
    renderResults([]);
    return;
  }

  const uniqueResults = getLowestPricePerProductPerSupplier(results);
  uniqueResults.sort((a, b) => a.price - b.price);
  renderResults(uniqueResults);
  setStatus(`Foram encontrados ${uniqueResults.length} resultado(s).`);
  setReason(apiErrorMessage || '');
}

searchButton.addEventListener('click', searchProducts);
searchInput.addEventListener('input', event => {
  renderSuggestionItems(event.target.value);
});
searchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    event.preventDefault();
    hideSuggestions();
    searchProducts();
  }
  if (event.key === 'Escape') {
    hideSuggestions();
  }
});
searchInput.addEventListener('blur', () => {
  setTimeout(hideSuggestions, 150);
});

suggestionsContainer.addEventListener('click', event => {
  const clicked = event.target.closest('.suggestion-item');
  if (clicked) {
    selectSuggestion(clicked.dataset.value);
  }
});

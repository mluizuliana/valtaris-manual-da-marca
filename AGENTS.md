# Valtaris

Este arquivo reúne o contexto, as decisões e as referências para continuar o projeto. Os caminhos abaixo são relativos à raiz.

## Contexto e posicionamento

A Valtaris está estruturando sua oferta de serviços para empresas. Consultoria, criação de sites e organização de processos são exemplos de atuação. A abordagem é entender a demanda, avaliar a viabilidade e propor um escopo com entregas, prazo e investimento. O catálogo definitivo ainda está em aberto.

A frase usada nos cartões e na apresentação é **“Entender o desafio. Dar forma à solução.”** Preserve a linguagem clara, sóbria e específica. Apresente possibilidades como exemplos e evite inventar clientes, portfólio, depoimentos, certificações ou resultados.

As peças desta edição são demonstrativas. Use dados fictícios ou campos editáveis, como `Nome Sobrenome`, `Empresa Exemplo`, `contato@example.com` e `(00) 00000-0000`. Preserve a confidencialidade de nomes reais, da divisão de responsabilidades e de vínculos profissionais. Mantenha esses dados fora das peças, dos metadados, do código distribuído e de textos destinados ao público.

## Identidade visual

- A arte aprovada está em `material/valtaris_logo_principal.pdf`. Preserve esse original e a cópia em `identidade-visual/02_MARCA/originais/`. Use as versões vetorizadas do kit como aplicações da mesma marca.
- Consulte `identidade-visual/01_MANUAL/Valtaris_Manual_da_Marca.pdf` para versões do logotipo, tamanhos, área de proteção, paleta e tipografia. As cores de base são preto `#171712` e marfim `#F3EFE6`, com dourado `#A17C37` nos detalhes. As famílias tipográficas são Source Serif 4 e Source Sans 3, disponíveis com licenças em `07_FONTES/` dentro do kit.
- Use a geometria do símbolo como referência para as linhas de apoio. Nas capas, dê espaço à marca e ao título. Nomes, datas, códigos, valores e demais dados comerciais entram a partir da segunda página. Feche com uma composição discreta e uma frase ligada ao propósito do documento.
- Preserve o formato final dos cartões de 90 × 50 mm e a sangria de 3 mm por lado na versão para gráfica. Atualize frente e verso em PNG, PDF e SVG quando houver mudança no cartão. Confira também o PDF frente e verso com sangria.

## Mapa do projeto

| Caminho | Conteúdo |
| --- | --- |
| `identidade-visual/00_COMECE_AQUI/` | Visão geral em PDF e painel em PNG. |
| `identidade-visual/01_MANUAL/` e `02_MARCA/` dentro do kit | Manual de marca, original preservado e versões em SVG, PNG e PDF. |
| `identidade-visual/03_CARTOES/` e `04_COMERCIAL/` dentro do kit | Cartões e arquivos de impressão, apresentação comercial em PDF e PowerPoint. |
| `identidade-visual/05_DOCUMENTOS/` | Proposta em branco e preenchida, orçamento resumido, levantamento de demanda, registro de reunião, registro de entrega e papel timbrado, em DOCX e PDF. |
| `identidade-visual/06_DIGITAL/` | Avatar, capa horizontal, posts, peça de contato e assinatura de e-mail. |
| `identidade-visual/07_FONTES/` a `09_REFERENCIAS/` | Fontes e licenças, aplicações editáveis e referências de design. |
| `identidade-visual/10_ORCAMENTO_ONLINE/` | Cópia local do orçamento demonstrativo. Abra `index.html` e consulte `Como_usar.txt` e `Acesso_online.txt`. |
| `orcamento-online/dist/` | Fonte HTML, CSS e JavaScript do orçamento online e seus arquivos de apoio. |
| `Valtaris_Identidade_Visual_Exemplos.zip` | Pacote de distribuição que espelha a pasta `identidade-visual/`. |
| `_producao/` | Scripts de produção, prévias, verificações, dependências locais e backups. |

## Orçamento online

É uma proposta demonstrativa de organização do fluxo de solicitações. A apresentação tem capa, navegação por seções, contexto, entregas, prazo, investimento, condições e encerramento. O exemplo atual é `EX-001`, da Empresa Exemplo, com total ilustrativo de R$ 3.000,00 e prazo de 12 dias úteis.

Mantenha o conteúdo alinhado com `identidade-visual/05_DOCUMENTOS/02_Proposta_Exemplo.pdf`. O PDF para download deve acompanhar a mesma proposta em `orcamento-online/dist/assets/Proposta_Exemplo.pdf` e na cópia local do kit.

O orçamento foi publicado no Sites com acesso restrito à conta proprietária. Preserve essa configuração até o usuário pedir outra forma de acesso. O endereço e as instruções estão em `identidade-visual/10_ORCAMENTO_ONLINE/Acesso_online.txt`. O site institucional da Valtaris fica para uma etapa futura.

## Como manter o kit sincronizado

1. Confira primeiro as peças finais em `identidade-visual/`. A última edição do kit é a 02, sincronizada em 09/10/2026. Em 02/12/2026, a pasta e o ZIP ainda coincidiam em seus 121 arquivos. A cópia local do orçamento, o PDF para download e as duas cópias do logotipo original também coincidiam com suas referências.
2. Faça apenas as alterações necessárias ao pedido. Aplique mudanças à peça editável e às exportações correspondentes. Revise visualmente as peças alteradas, inclusive as páginas de documentos.
3. Quando uma peça exibida no painel mudar, atualize o PDF e o PNG da visão geral. `_producao/handoff.py` monta as prévias impressas a partir dos PDFs finais. Revise também o texto de edição e a data de sincronização quando regenerar o painel.
4. Se mudar o orçamento online, confira os arquivos em `orcamento-online/dist/` e a cópia em `10_ORCAMENTO_ONLINE/`, preservando as instruções locais. Valide a apresentação no computador e no celular e teste o download do PDF.
5. Quando mudar qualquer arquivo do kit, gere novamente o ZIP a partir de `identidade-visual/` e compare os caminhos e o conteúdo de cada arquivo. `_producao/audit.py` verifica os materiais e gera o pacote. A estrutura e os scripts de produção estão disponíveis para reaproveitamento.

## Compartilhamento e ambiente de trabalho

O README público pode apresentar o projeto, as peças e as instruções de uso local. Mantenha credenciais, links privados, configurações de publicação e arquivos de trabalho fora da versão pública. Revise os arquivos selecionados antes de publicar no GitHub, especialmente `_producao/`, os metadados de hospedagem e `Acesso_online.txt`.

Neste computador, use o monitor de cima para janelas e abas de navegador abertas ou controladas pelo Codex. Se a ferramenta permitir posicionar a janela, faça isso antes de interagir. Avise o usuário quando a limitação de posicionamento afetar a tarefa e preserve as janelas pessoais fora do trabalho.

# AgroTech | Todos Contra a Fome

Protótipo navegável atualizado para a **Fase 4** (Engenharia de Software — FIAP, 1ESOR 2026): uma plataforma de apoio à agricultura familiar e aos pequenos produtores rurais, alinhada à **ODS 2 — Fome Zero e Agricultura Sustentável (Meta 2.4)**.

## Descrição

Segundo o Censo Agropecuário 2017 (IBGE), a agricultura familiar responde por cerca de 77% dos estabelecimentos agropecuários do país, mas poucos receberam orientação técnica. O AgroTech propõe uma tecnologia simples que aproxima informação de quem produz, em três etapas: **planejamento**, **monitoramento** e **recomendações compreensíveis**. Este site é a interface prototipada dessa proposta (Entregas 1 e 2).

## Tecnologias

- HTML5 semântico
- CSS3 (Flexbox, Grid, media queries, variáveis CSS)
- JavaScript puro (Vanilla JS)
- Ícones e ilustrações em SVG (sem bibliotecas, sem frameworks, sem backend)

## Como executar

1. Baixe/clone a pasta `agrotech/`.
2. Sirva a pasta por HTTP com um servidor estático para que o player incorporado do YouTube identifique a origem da página:
   ```bash
   cd agrotech
   python3 -m http.server 8000
   # acesse http://localhost:8000
   ```
3. **GitHub Pages:** envie a pasta para um repositório e ative Pages na branch desejada. Todos os caminhos são relativos e funcionam em hospedagem estática.

### Pitch Vídeo

O [roteiro do novo PV da Fase 4](docs/roteiro-pitch-fase-4.md) prevê **2min50s** e apresenta os testes de contato e o histórico de observações. A gravação e a publicação do novo vídeo estão pendentes; o player e o link atuais ainda correspondem ao PV anterior. O roteiro inclui as instruções para substituir o link na Home após a publicação.

A Home incorpora o vídeo https://youtu.be/QftPNP8WEoM pelo player do YouTube. Em HTTP/HTTPS, o botão de play carrega o player com a origem da página. Ao abrir o HTML diretamente por `file://`, o botão abre o vídeo no YouTube, evitando o erro 153 causado pela ausência de identificação da página. Há também um link direto abaixo da descrição. Para testar o embed localmente, use `http://localhost:8000`.

### Imagens

As imagens de `assets/images/` são ilustrações SVG autorais, usadas no lugar de fotografias. Para usar fotos reais, substitua `plantacao.svg` e `muda.svg` por imagens de licença livre (ajustando o `src` e o `alt` nos HTMLs).

## Estrutura

```text
agrotech/
├── index.html           Início (hero, 3 cards, Pitch Vídeo)
├── planejamento.html    Planejamento do Cultivo (formulário)
├── monitoramento.html   Monitoramento da Plantação (indicadores + observações)
├── ia.html              Recomendações Inteligentes (exemplos)
├── contato.html         Fale Conosco (validação de nome, e-mail e mensagem)
├── css/styles.css
├── js/main.js
├── assets/{images,icons,videos}/
└── README.md
```

## Páginas

| Página | Conteúdo |
| --- | --- |
| Início | Título, texto, botão para a seção do vídeo, cards que levam às demais páginas, Pitch Vídeo |
| Planejamento | Cultura, área (ha) e localização com `required`, `min`, `max`; mensagem demonstrativa |
| Monitoramento | Umidade 72%, temperatura 24 °C, luminosidade 85% (fictícios); histórico de observações salvo no navegador, com exclusão |
| IA | Card de status e dicas; "Nova Análise" alterna entre exemplos pré-definidos |
| Contato | Nome completo com nome e sobrenome de ao menos duas letras; e-mail válido; assunto obrigatório; mensagem não vazia de até 500 caracteres, com contador |

## Acessibilidade e responsividade

Menu hambúrguer funcional no mobile (fecha com `Esc`), link "pular para o conteúdo", foco visível, labels associados, um `h1` por página, página ativa com `aria-current="page"`, mensagens em regiões `aria-live` e respeito a `prefers-reduced-motion`.

## Limitações do protótipo

- Não há backend, autenticação, banco de dados, APIs, IA real nem integração com sensores.
- Indicadores do Monitoramento são **dados fictícios** fixos.
- O "planejamento" e as "recomendações" são **simulações de interface**, não análises agronômicas.
- Observações ficam no `localStorage` deste navegador e não são sincronizadas com outros dispositivos. Se o armazenamento estiver bloqueado, a interface avisa que o registro é temporário.
- O formulário de contato **não envia** mensagens: o envio é simulado.
- O Pitch Vídeo depende de conexão com a internet e de o vídeo permitir incorporação no YouTube.

## Entrega da Fase 4

- **Fale conosco:** rejeita campos vazios ou contendo somente espaços; exige nome e sobrenome com ao menos duas letras cada, aceita acentos, hífens e apóstrofos e rejeita números. Partículas intermediárias (como “de” e “e”) são permitidas.
- **E-mail:** valida o formato, incluindo domínio, como `nome@exemplo.com`.
- **Mensagem:** obrigatória, com limite de 500 caracteres e contador atualizado durante a digitação. Não há tamanho mínimo além de um conteúdo não vazio.
- **Feedback:** erros em português junto aos campos, indicação acessível de campo inválido e foco no primeiro erro ao enviar. Dados são mantidos quando há erro.
- **Nova funcionalidade fora do contato:** histórico de observações em Monitoramento, com data e hora, persistência após recarregar e exclusão individual. Textos são inseridos como texto, sem interpretar HTML.
- **Usabilidade:** rótulos visíveis no contato e nas observações, instruções de preenchimento, estado vazio no histórico, menu móvel fechado fora da navegação por teclado, formulário antes da ilustração no celular e preservação da identidade visual.

### Roteiro de verificação

1. Em Contato, envie tudo vazio e depois apenas espaços: os erros devem aparecer e o foco deve ir ao nome.
2. Teste `Maria`, `M Silva`, `Maria S` e `Maria 123`: devem ser recusados. `João da Silva`, `Li Wu` e `Ana-Maria D’Ávila` devem ser aceitos.
3. Teste e-mails sem `@`, sem domínio ou sem extensão; depois use `ana@exemplo.com`.
4. Teste uma mensagem só com espaços, uma mensagem de um caractere e outra de 500. O contador deve acompanhar a edição; a digitação não deve ultrapassar 500.
5. Preencha todos os campos corretamente: a interface deve informar que o envio é demonstrativo e limpar os campos e o contador.
6. Em Monitoramento, registre uma observação, recarregue e confira o histórico. Exclua o registro e recarregue novamente.
7. Em uma janela estreita, navegue por teclado: com o menu fechado, seus links não devem receber foco; abra o menu e feche com `Esc`. Confira a disposição em celular, tablet e desktop.

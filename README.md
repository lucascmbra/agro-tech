# AgroTech | Todos Contra a Fome

Projeto acadêmico desenvolvido para a **Fase 4 de Engenharia de Software — FIAP, turma 1ESOR, 2026**.

O AgroTech é um protótipo de site voltado a agricultores familiares e pequenos produtores. A ideia é ajudar na organização do cultivo, com planejamento, monitoramento e exemplos de recomendações, em alinhamento com o **ODS 2 — Fome Zero e Agricultura Sustentável**, especialmente a Meta 2.4.

## Integrantes

| Nome | RM |
| --- | --- |
| Kevin Bernardo Figueiredo da Rocha | 576163 |
| Ivan Gabriel Soares Guatura | 574467 |
| Lucas de Aguiar Coimbra | 575586 |
| Erick Oliveira da Silva Alonso | 575365 |
| Paulo César dos Santos Morais | 576540 |

## Tecnologias

- HTML5
- CSS3
- JavaScript puro
- SVG para ícones e ilustrações

## Como executar

1. Clone o repositório ou baixe os arquivos.
2. Abra o arquivo `index.html` no navegador.
3. Use o menu para conhecer as páginas.

Não é necessário instalar dependências ou iniciar um servidor. Para assistir ao vídeo, é preciso ter conexão com a internet.

## Páginas e funcionalidades

- **Início:** apresentação do projeto e vídeo.
- **Planejamento:** formulário com cultura, área e localização, com validação e confirmação dos dados.
- **Monitoramento:** indicadores demonstrativos e histórico de observações, salvo no navegador com `localStorage`. Cada registro pode ser excluído.
- **Recomendações — IA:** exemplos de orientações, com um botão para alternar entre cenários predefinidos.
- **Contato:** formulário com validação de nome completo, e-mail, assunto e mensagem, além de contador de caracteres.

O site possui layout responsivo, menu para celular e recursos de acessibilidade, como navegação por teclado, rótulos nos campos e mensagens de erro.

## Estrutura

```text
agro-tech/
├── index.html
├── planejamento.html
├── monitoramento.html
├── ia.html
├── contato.html
├── css/styles.css
├── js/main.js
├── assets/
└── README.md
```

## Como testar

- Envie o formulário de contato vazio e com dados inválidos para conferir as mensagens de erro. Depois, preencha corretamente para ver a confirmação.
- Adicione uma observação em Monitoramento, recarregue a página e confira se ela foi mantida. Teste também a exclusão.
- Preencha o planejamento e use o botão “Nova Análise” na página de recomendações.
- Confira a navegação pelo teclado e o layout em diferentes tamanhos de tela.

## Vídeo de apresentação

[Assistir ao vídeo no YouTube](https://www.youtube.com/watch?v=Vml3t3xXNSY)

## Limitações

Este é um protótipo acadêmico, sem backend, sensores ou integração com inteligência artificial. Os indicadores são fictícios e as recomendações são exemplos prontos. O planejamento apenas confirma os dados informados, e o formulário de contato simula o envio.

As observações ficam salvas apenas no navegador utilizado e podem ser perdidas ao limpar os dados do site.

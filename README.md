# LIAx_00 — Portfólio

> CONSTRUIR. DESENHAR. IMPACTAR.

Portfólio de **Elias Araújo Rodrigues (Liax_00)**, desenvolvedor júnior em formação que também desenha, compõe e conta histórias. O site reúne meus projetos de código e meus trabalhos criativos (quadrinhos, branding e beats) em uma identidade visual brutalista.

**[Acessar o portfólio](https://3liaaas.github.io/SitePortifolio/)**

<img width="1848" height="938" alt="Captura de tela da página inicial do portfólio" src="https://github.com/user-attachments/assets/d226823c-5138-409f-a3a1-d3d3729ce024" />

---

## Destaques

- Feito do zero com HTML, CSS e JavaScript puros, sem framework.
- Responsivo, com tema claro e escuro.
- Cuidado com desempenho e acessibilidade: imagens com carregamento tardio, áudios carregados sob demanda, foco visível no teclado e respeito à preferência de menos movimento do sistema.
- Visual brutalista: tipografia expressiva, bordas grossas, sombras duras e contraste forte.

## Projetos de código

| Projeto | Status | Descrição |
|---|---|---|
| Portfólio v2 | No ar | Este site. |
| Sistema de chamados | Em desenvolvimento | Abertura e acompanhamento de chamados de TI, com login, prioridade, status, filtros e painel. API REST e banco SQL. |
| Automação com Apps Script | Em breve | Formulário, planilha e alertas por e-mail no Google Workspace, com dados fictícios. |

## Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura semântica das seções |
| CSS3 | Layout com Grid e Flexbox, variáveis CSS, tema claro/escuro, animações e responsividade |
| JavaScript | Tema, menu mobile, animações ao rolar e visualizador de áudio |
| Web Audio API | Visualizador dos beats em tempo real |
| GLightbox | Galerias de imagens |
| Lenis | Rolagem suave |
| GitHub Pages | Hospedagem |

## Funcionalidades

- Menu responsivo, com versão para celular.
- Alternância entre tema claro e escuro, com a preferência salva em `localStorage`.
- Galerias de imagens com visualização ampliada.
- Player de beats com visualizador de áudio e reprodução de uma faixa por vez.
- Vídeo de fundo na seção principal.
- Animações ao rolar a página e rolagem suave, desativadas para quem prefere menos movimento.
- Navegação por âncoras entre as seções.

## Decisões técnicas

- JavaScript em arquivo próprio (`script.js`), sem código inline no HTML.
- Bibliotecas externas com versão fixa.
- Ícones das tecnologias como SVG locais, sem carregar bibliotecas de ícones inteiras.
- Visualizador de áudio ativo só enquanto algum beat está tocando.
- Imagens da galeria com `loading="lazy"` e áudios com `preload="none"`.

## Estrutura

```text
├── index.html     # estrutura da página
├── style.css      # estilos, temas e responsividade
├── script.js      # interações
└── icons/         # ícones e SVGs locais
```

As imagens, o vídeo e os áudios ficam em pastas de mídia na raiz do repositório.

## Rodando localmente

```bash
git clone https://github.com/3liaaas/SitePortifolio.git
cd SitePortifolio
```

Abra o `index.html` no navegador ou use uma extensão como o Live Server do VS Code.

## Áreas criativas

- **Mangás e HQs:** quadrinhos autorais, criação de personagens, roteiro e arte-final digital.
- **Direção de arte:** identidade visual, peças gráficas, comunicação visual e conceitos de branding.
- **Produção musical:** beats autorais, experimentação sonora e criação de trilhas.

**Design e ilustração:** Adobe Photoshop, Affinity, Canva.
**Produção audiovisual:** FL Studio, Adobe Premiere Pro, Adobe After Effects.

## Sobre o autor

Sou Elias Araújo Rodrigues, estudante de Análise e Desenvolvimento de Sistemas e estagiário de suporte de TI. Estou construindo minha base em desenvolvimento web e Java, e busco minha primeira oportunidade como desenvolvedor júnior. Combino conhecimento técnico e artístico em projetos autorais.

O portfólio está em constante evolução, acompanhando meus estudos e novos projetos.

## Contato

- [Portfólio](https://3liaaas.github.io/SitePortifolio/)
- [LinkedIn](https://www.linkedin.com/in/elias-araujo-rodrigues-6687ba355/)
- [GitHub](https://github.com/3liaaas)
- E-mail: contato.elias021021@gmail.com

## Créditos

Ícones de tecnologias: [Devicon](https://devicon.dev). Fontes: Syne, Space Grotesk e JetBrains Mono (Google Fonts).
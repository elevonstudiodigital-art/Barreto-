# Barreto Marcenaria — Site Modelo (Elevon Studio)

Site demonstrativo de **nível profissional** para o nicho de **marcenaria residencial e móveis planejados sob medida**, criado como modelo da **Elevon Studio**.

Visual clean, claro e premium (branco, bege, madeira clara e marrom suave), totalmente responsivo e com foco em conversão para o **WhatsApp**.

## Estrutura

```
.
├── index.html    # Marcação semântica + SEO + dados estruturados
├── styles.css    # Identidade visual, layout responsivo e animações leves
├── script.js     # Menu mobile, animações de scroll, integração WhatsApp e formulário
└── README.md
```

## Seções

1. Header fixo com navegação e CTA
2. Hero com chamada principal e botões de conversão
3. Diferenciais
4. Serviços (cozinhas, guarda-roupas, painéis, banheiros, escritórios, áreas gourmet, soluções inteligentes)
5. Galeria de projetos com efeito hover
6. Como funciona (passo a passo)
7. Faixa de chamada comercial
8. Depoimentos
9. Formulário de orçamento (envia direto para o WhatsApp)
10. Footer completo + botão flutuante de WhatsApp

## Como usar

Abra o `index.html` em qualquer navegador. Não há dependências ou build.

### Personalização

- **Número de WhatsApp:** edite `WHATSAPP_NUMBER` no início do `script.js` (formato internacional, somente dígitos — ex.: `5511999999999`).
- **Mensagem padrão:** ajuste `WHATSAPP_MSG` no mesmo arquivo.
- **Cores:** todas as cores estão centralizadas nas variáveis CSS (`:root`) em `styles.css`.
- **Imagens:** as fotos do hero, galeria e faixa comercial usam URLs do Unsplash; substitua pelos projetos reais da marcenaria.

## SEO

Inclui `title`, `meta description`, palavras-chave de busca local (marcenaria residencial, móveis planejados, marcenaria sob medida, marcenaria local), Open Graph e dados estruturados Schema.org (`HomeAndConstructionBusiness`).

---

Modelo desenvolvido por **Elevon Studio**.

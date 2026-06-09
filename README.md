# Fast Grocery

Aplicação web para criação e gerenciamento de listas de compras, desenvolvida como projeto da **AV1 — Módulo 2** do curso de Frontend.

---

## Tema escolhido

**Lista de Compras** — o usuário digita o nome e a categoria de cada item e os adiciona à lista. Os itens podem ser removidos clicando sobre eles.

---

## Funcionalidades

- Adicionar itens à lista com nome e categoria livres (digitados pelo usuário)
- Remover itens clicando sobre eles
- Validação: ambos os campos (nome e categoria) precisam estar preenchidos para adicionar
- Foco automático retorna ao campo de nome após cada adição
- Layout responsivo: 3 colunas no desktop, 2 colunas no mobile

---

## Tecnologias utilizadas

| Tecnologia | Uso |
|---|---|
| HTML5 semântico | Estrutura da página (`header`, `nav`, `main`, `section`, `footer`) |
| CSS3 + Flexbox | Estilização, layout e responsividade |
| JavaScript puro | Manipulação de DOM e eventos |

---

## Estrutura de arquivos

```
FastGrocery-FG/
├── index.html           <- página principal
├── css/
│   ├── custom.css       <- estilos do projeto
│   └── shopping-basket.png
├── js/
│   └── app.js           <- lógica JavaScript
└── README.md
```

---

## Como rodar

Nenhuma dependência ou instalação necessária. Basta abrir o arquivo `index.html` diretamente no navegador.

Para rodar com live reload durante o desenvolvimento, use a extensão **Live Server** do VS Code.

---

## Critérios de avaliação

| Critério | Status |
|---|---|
| HTML semântico (`header`, `main`, `footer`, `section`) | Implementado |
| CSS com Flexbox e boas práticas | Implementado |
| Responsividade com Media Query | Implementado (breakpoint em 768px) |
| Uso de Bootstrap ou Tailwind | Não utilizado — estilização feita inteiramente à mão |
| Manipulação de DOM com JavaScript | Implementado |

---

## Paleta de cores

Tons terrosos e naturais, alinhados ao tema de mercado/groceries.

```
--color-primary:  #4c4d33  (verde-oliva escuro — painéis)
--color-accent:   #3e7274  (teal — botão e destaque)
--color-dark:     #262617  (quase preto — navbar e itens)
--color-surface:  #a5a59c  (cinza-oliva claro — fundo)
```

---

*Projeto desenvolvido para a AV1 do Módulo 2*

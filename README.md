# Para Ti, Meu Amor

Website romântico estático criado a partir do documento fornecido.

## Estrutura

- `index.html` - estrutura completa das 8 secções, textos, galeria, carta, convite e mensagem final.
- `styles.css` - layout responsivo, animações, glassmorphism, cartões, modal, envelope e final cinematográfico.
- `script.js` - partículas, animações ao scroll, modal da galeria, envelope interativo, convite e overlay final.

## Como executar localmente

Opção simples:

1. Abra `index.html` diretamente no navegador.

Opção com servidor local, caso queira simular produção:

```bash
cd outputs
npx serve .
```

Depois abra o endereço indicado pelo terminal.

## Fotografias

As fotografias ainda estão como placeholders. Para substituir:

1. Coloque as imagens numa pasta, por exemplo `images/`.
2. Substitua o conteúdo dos placeholders por `<img src="images/nome-da-foto.jpg" alt="Descrição da foto">`.
3. Mantenha os atributos `data-title` e `data-caption` nos botões da galeria para preservar o modal.

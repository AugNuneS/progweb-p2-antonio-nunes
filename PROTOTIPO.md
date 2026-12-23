# Protótipo — Projeto 2

Autor: Antonio Augusto Ramalho Nunes

## O produto
Um sistema para a recepção de uma clínica veterinária que permite cadastrar os tutores e os seus pets e acompanhar os atendimentos.

## Telas do fluxo principal
1. Lista de tutores (com o formulário "Novo tutor" ao lado)
2. Novo tutor com erro (a mensagem aparece embaixo do campo errado)
3. Lista de tutores com o tutor novo e o aviso "Pronto: tutor … cadastrado."
4. Confirmação de remoção, com o nome do tutor
5. Lista de tutores com o aviso "Pronto: tutor … removido."

## Os três problemas do Projeto 1 que este projeto resolve
| # | Problema (do REL_HEURISTICA.md) | Heurística | Gravidade | Como resolvo |
|---|---|---|---|---|
| 1 | Problema 3: ao cadastrar com um campo errado, a mensagem aparece no topo da página, fora da área visível, e parece que nada aconteceu | 9 (reconhecer, diagnosticar e sair do erro) | 3 | **Já no código:** o componente `Campo` mostra o erro logo abaixo do campo, com `aria-invalid` e `aria-describedby`, e o foco vai para o campo que precisa ser corrigido. No protótipo, o frame "Novo tutor - erro" mostra o campo em vermelho com a frase embaixo |
| 2 | Problema 6: ao remover não aparece "Removendo…" e o botão continua ativo; o clique duplo gera o erro falso "não encontrado" | 1 (visibilidade do status) e 5 (prevenção de erros) | 2 | No protótipo, o botão da linha fica desabilitado com o texto "Removendo…" e a região de status avisa. No código entra na Semana 9, quando a remoção passar a esperar a API (hoje os dados são locais e a remoção é instantânea) |
| 3 | Problema 5: os botões dizem só "Remover"; o leitor de tela anuncia "Remover, Remover, Remover" sem dizer de quem | WCAG — Perceptível/Operável (nome acessível) | 2 | **Já no código:** o botão de cada linha tem o nome do tutor em um `<span className="visually-hidden">`, então o leitor de tela diz "Remover Mariana Souza". A confirmação também usa o nome: "Remover o tutor Mariana Souza? Esta ação não pode ser desfeita." |

## Wireframe e componentes
![Wireframe no papel](docs/s7/wireframe.jpg)

- Componentes: `App`, `Cabecalho`, `Aviso`, `FormTutor` (com um `Campo` para cada entrada), `ListaTutores` e `ItemTutor`.
- Estado e onde ele mora: a lista de tutores (`tutores`), o aviso da última ação (`aviso`) e o erro do formulário (`erroForm`) moram no `App`, o pai comum do formulário e da lista. O texto de cada campo (`nome`, `cpf`, `telefone`) mora no `FormTutor`.

## Link do Figma
(em casa: cole aqui o link de compartilhamento)

## Teste com uma pessoa
(em casa: quem testou e dois pontos em que ela travou)

# Árvore binária de busca em JavaScript

Código em `src/`. Os testes em `test/` são o contrato.

```bash
npm test
npm run test:watch
```

Requer Node 22+. Não tem dependências.

## O que implementar

| Etapa | Membro | Comportamento |
|---|---|---|
| Nó | `new TreeNode(value)` | `value`, `left = null`, `right = null` |
| Inserção | `new BinaryTree()` | começa com `root = null` |
| | `insert(value)` | menor vai para a esquerda, maior vai para a direita; ignora duplicados |
| DFS | `preOrder()` | devolve um array: nó, esquerda, direita |
| | `inOrder()` | devolve um array: esquerda, nó, direita |
| | `postOrder()` | devolve um array: esquerda, direita, nó |
| BFS | `levelOrder()` | devolve um array: nível por nível, da esquerda para a direita |
| BST | `search(value)` | `true` ou `false`, descendo pela regra de ordem |

## Regras

- **Duplicados são ignorados.** Se o valor já existe na árvore, o `insert` não faz nada: a árvore não ganha nenhum nó e não muda de forma.

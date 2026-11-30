# Árvore binária de busca em JavaScript

Implementação de uma árvore binária de busca (BST) em JavaScript, sem dependências, com inserção, busca e os percursos em profundidade (DFS) e em largura (BFS).

Requer Node 22+.

## Como rodar

```bash
node src/index.js
```

```bash
npm test
```

```bash
npm run test:watch
```

## Estrutura

| Arquivo | Papel |
|---|---|
| `src/tree-node.js` | `TreeNode`: o nó, com `value`, `left` e `right` |
| `src/binary-tree.js` | `BinaryTree`: a árvore, com toda a lógica |
| `src/binary-search-tree.js` | `BinarySearchTree`: a API pública, que delega para a `BinaryTree` |
| `src/index.js` | exemplo de uso |
| `test/binary-search-tree.test.js` | testes com `node:test` |

## API

Disponível em `BinaryTree` e em `BinarySearchTree`. *n* é o número de nós e *h* é a altura da árvore.

| Operação | Método | Comportamento | Tempo |
|---|---|---|---|
| Inserção | `insert(value)` | menor vai para a esquerda, maior vai para a direita | O(h) |
| Busca | `search(value)` | `true` ou `false`, descendo um único caminho pela regra de ordem | O(h) |
| DFS | `preOrder()` | array: nó, esquerda, direita | O(n) |
| | `inOrder()` | array: esquerda, nó, direita (sai ordenado) | O(n) |
| | `postOrder()` | array: esquerda, direita, nó | O(n) |
| BFS | `levelOrder()` | array: nível por nível, da esquerda para a direita | O(n) |

```js
import { BinarySearchTree } from './src/binary-search-tree.js';

const tree = new BinarySearchTree();
for (const value of [10, 5, 15, 3, 7, 12, 18]) tree.insert(value);

tree.search(7);    // true
tree.inOrder();    // [3, 5, 7, 10, 12, 15, 18]
tree.levelOrder(); // [10, 5, 15, 3, 7, 12, 18]
```

A árvore que esse exemplo monta, a mesma de `src/index.js`:

```text
nível 0:            10
                  /    \
nível 1:         5      15
                / \    /  \
nível 2:       3   7  12   18
```

Árvore invertida:

```text
nível 0:            10
                  /    \
nível 1:        15      5
               /  \    / \
nível 2:      18  12  7   3
```

## Complexidade

- **Inserção e busca dependem da altura.** Numa árvore balanceada, *h* ≈ log₂ *n*, então as duas operações custam O(log *n*). Se os valores chegam ordenados, a árvore vira uma lista ligada: *h* = *n* − 1, e as duas operações passam a custar O(*n*).
- **Os percursos visitam todos os nós**, então custam O(*n*) em qualquer formato de árvore. O array devolvido também ocupa O(*n*).
- **Memória auxiliar:** os percursos DFS são recursivos e usam O(*h*) de pilha de chamadas. O BFS usa uma fila que, no pior caso, guarda o nível mais largo da árvore, até O(*n*).

## Regras

- **Duplicados são ignorados.** Se o valor já existe na árvore, o `insert` não faz nada: a árvore não ganha nenhum nó e não muda de forma.
- **Sem balanceamento.** O formato da árvore depende só da ordem de inserção.

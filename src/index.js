import { BinarySearchTree } from './binary-search-tree.js';

const tree = new BinarySearchTree();
tree.insert(10);
tree.insert(5);
tree.insert(15);
tree.insert(3);
tree.insert(7);
tree.insert(12);
tree.insert(18);

console.log(tree.search(7)); // true
console.log(tree.search(20)); // false

console.log(tree.inOrder()); // [3, 5, 7, 10, 12, 15, 18]
console.log(tree.preOrder()); // [10, 5, 3, 7, 15, 12, 18]

// tree.invert(tree);
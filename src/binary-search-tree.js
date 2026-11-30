import { BinaryTree } from './binary-tree.js';

export class BinarySearchTree {
  constructor() {
    this.tree = new BinaryTree();
  }

  invert(value) {
    this.tree.invert(value);
  }

  insert(value) {
    this.tree.insert(value);
  }

  search(value) {
    return this.tree.search(value);
  }

  inOrder() {
    return this.tree.inOrder();
  }

  preOrder() {
    return this.tree.preOrder();
  }

  postOrder() {
    return this.tree.postOrder();
  }

  levelOrder() {
    return this.tree.levelOrder();
  }
}

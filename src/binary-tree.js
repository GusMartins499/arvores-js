import { TreeNode } from './tree-node.js';

export class BinaryTree {
  constructor() {
    this.root = null;
  }

  invert() {
    if (this.root === null) return this;

    const queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift();

      if (node.right) queue.push(node.right);
      if (node.left) queue.push(node.left);

      [node.left, node.right] = [node.right, node.left];
    }

    return this;
  }

  levelOrder() {
    if (this.root === null) return [];

    const result = [];
    const queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift();
      result.push(node.value);

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }

    return result;
  }

  #postOrderRecursive(node, result) {
    if (node === null) return;
    this.#postOrderRecursive(node.left, result);
    this.#postOrderRecursive(node.right, result);
    result.push(node.value);
  }

  // left, right, root
  postOrder() {
    const result = [];
    this.#postOrderRecursive(this.root, result);
    return result;
  }

  #inOrderRecursive(node, result) {
    if (node === null) return;
    this.#inOrderRecursive(node.left, result);
    result.push(node.value);
    this.#inOrderRecursive(node.right, result);
  }

  // left, root, right
  inOrder() {
    const result = [];
    this.#inOrderRecursive(this.root, result);
    return result;
  }

  #preOrderRecursive(node, result) {
    if (node === null) return;
    result.push(node.value);
    this.#preOrderRecursive(node.left, result);
    this.#preOrderRecursive(node.right, result);
  }

  // root, left, right
  preOrder() {
    const result = [];
    this.#preOrderRecursive(this.root, result);
    return result;
  }

  #searchRecursive(node, value) {
    if (node === null) return false;

    if (value === node.value) return true;

    if (value < node.value) {
      return this.#searchRecursive(node.left, value);
    } else {
      return this.#searchRecursive(node.right, value);
    }
  }

  search(value) {
    return this.#searchRecursive(this.root, value);
  }

  #insertRecursive(node, value) {
    if (value === node.value) return; // Ignore duplicates

    if (value < node.value) {
      if (node.left) {
        this.#insertRecursive(node.left, value);
      } else {
        node.left = new TreeNode(value);
      }
    } else {
      if (node.right) {
        this.#insertRecursive(node.right, value);
      } else {
        node.right = new TreeNode(value);
      }
    }
  }

  insert(value) {
    if (this.root === null) {
      this.root = new TreeNode(value);
    } else {
      this.#insertRecursive(this.root, value);
    }
  }
}

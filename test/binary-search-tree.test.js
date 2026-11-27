import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { BinaryTree } from '../src/binary-tree.js';
import { TreeNode } from '../src/tree-node.js';

function buildSampleTree() {
  const tree = new BinaryTree();
  for (const value of [50, 30, 70, 20, 40, 60, 80]) tree.insert(value);
  return tree;
}

function collectNodes(tree) {
  const nodes = [];
  const walk = (node) => {
    if (node === null) return;
    nodes.push(node);
    walk(node.left);
    walk(node.right);
  };
  walk(tree.root);
  return nodes;
}

function assertValidBst(tree) {
  const walk = (node, low, high) => {
    if (node === null) return;
    assert.ok(node instanceof TreeNode, 'every node must be a TreeNode');
    if (low !== undefined) assert.ok(node.value > low, `${node.value} must be greater than ${low}`);
    if (high !== undefined) assert.ok(node.value < high, `${node.value} must be less than ${high}`);
    walk(node.left, low, node.value);
    walk(node.right, node.value, high);
  };
  walk(tree.root, undefined, undefined);
}

function seededRandom(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(values, random) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

describe('TreeNode', () => {
  it('stores the value and starts with no children', () => {
    const node = new TreeNode(10);
    assert.equal(node.value, 10);
    assert.equal(node.left, null);
    assert.equal(node.right, null);
  });
});

describe('insert', () => {
  it('a new tree starts empty', () => {
    assert.equal(new BinaryTree().root, null);
  });

  it('first insert becomes the root', () => {
    const tree = new BinaryTree();
    tree.insert(10);
    assert.ok(tree.root instanceof TreeNode);
    assert.equal(tree.root.value, 10);
  });

  it('a smaller value goes to the left', () => {
    const tree = new BinaryTree();
    tree.insert(10);
    tree.insert(5);
    assert.equal(tree.root.left.value, 5);
    assert.equal(tree.root.right, null);
  });

  it('a greater value goes to the right', () => {
    const tree = new BinaryTree();
    tree.insert(10);
    tree.insert(15);
    assert.equal(tree.root.right.value, 15);
    assert.equal(tree.root.left, null);
  });

  it('places every value in the expected position', () => {
    const tree = buildSampleTree();
    assert.equal(tree.root.value, 50);
    assert.equal(tree.root.left.value, 30);
    assert.equal(tree.root.right.value, 70);
    assert.equal(tree.root.left.left.value, 20);
    assert.equal(tree.root.left.right.value, 40);
    assert.equal(tree.root.right.left.value, 60);
    assert.equal(tree.root.right.right.value, 80);
  });

  it('a new value always enters as a leaf', () => {
    const tree = buildSampleTree();
    tree.insert(10);
    const ten = tree.root.left.left.left;
    assert.equal(ten.value, 10);
    assert.equal(ten.left, null);
    assert.equal(ten.right, null);
  });

  it('ignores duplicates', () => {
    const tree = buildSampleTree();
    tree.insert(40);
    tree.insert(50);
    assert.equal(collectNodes(tree).length, 7);
  });

  it('works with 0 and negative numbers', () => {
    const tree = new BinaryTree();
    tree.insert(0);
    tree.insert(-5);
    tree.insert(3);
    assert.equal(tree.root.value, 0);
    assert.equal(tree.root.left.value, -5);
    assert.equal(tree.root.right.value, 3);
  });

  it('sorted input degenerates into a linked list to the right', () => {
    const tree = new BinaryTree();
    for (const value of [1, 2, 3, 4, 5]) tree.insert(value);
    assert.equal(tree.root.left, null);
    assert.equal(tree.root.right.right.right.right.value, 5);
  });
});

describe('DFS', () => {
  let tree;
  beforeEach(() => {
    tree = buildSampleTree();
  });

  it('preOrder returns node, left, right', () => {
    assert.deepEqual(tree.preOrder(), [50, 30, 20, 40, 70, 60, 80]);
  });

  it('inOrder returns left, node, right', () => {
    assert.deepEqual(tree.inOrder(), [20, 30, 40, 50, 60, 70, 80]);
  });

  it('postOrder returns left, right, node', () => {
    assert.deepEqual(tree.postOrder(), [20, 40, 30, 60, 80, 70, 50]);
  });

  it('traversals return arrays', () => {
    assert.ok(Array.isArray(tree.preOrder()));
    assert.ok(Array.isArray(tree.inOrder()));
    assert.ok(Array.isArray(tree.postOrder()));
  });

  it('calling a traversal twice returns the same result', () => {
    assert.deepEqual(tree.preOrder(), tree.preOrder());
    assert.deepEqual(tree.inOrder(), [20, 30, 40, 50, 60, 70, 80]);
    assert.deepEqual(tree.inOrder(), [20, 30, 40, 50, 60, 70, 80]);
  });

  it('an empty tree returns an empty array', () => {
    const empty = new BinaryTree();
    assert.deepEqual(empty.preOrder(), []);
    assert.deepEqual(empty.inOrder(), []);
    assert.deepEqual(empty.postOrder(), []);
  });

  it('a lopsided tree is fully visited', () => {
    const chain = new BinaryTree();
    for (const value of [5, 4, 3, 2, 1]) chain.insert(value);
    assert.deepEqual(chain.preOrder(), [5, 4, 3, 2, 1]);
    assert.deepEqual(chain.postOrder(), [1, 2, 3, 4, 5]);
  });
});

describe('BFS', () => {
  it('levelOrder returns level by level, left to right', () => {
    assert.deepEqual(buildSampleTree().levelOrder(), [50, 30, 70, 20, 40, 60, 80]);
  });

  it('visits shallower nodes before deeper ones even across branches', () => {
    const tree = buildSampleTree();
    tree.insert(10);
    tree.insert(90);
    assert.deepEqual(tree.levelOrder(), [50, 30, 70, 20, 40, 60, 80, 10, 90]);
  });

  it('returns an array', () => {
    assert.ok(Array.isArray(buildSampleTree().levelOrder()));
  });

  it('calling it twice returns the same result', () => {
    const tree = buildSampleTree();
    assert.deepEqual(tree.levelOrder(), tree.levelOrder());
  });

  it('an empty tree returns an empty array', () => {
    assert.deepEqual(new BinaryTree().levelOrder(), []);
  });
});

describe('BST', () => {
  it('search finds every inserted value', () => {
    const tree = buildSampleTree();
    for (const value of [20, 30, 40, 50, 60, 70, 80]) assert.equal(tree.search(value), true);
  });

  it('search rejects values that were never inserted', () => {
    const tree = buildSampleTree();
    for (const value of [10, 25, 55, 100]) assert.equal(tree.search(value), false);
  });

  it('search returns false on an empty tree', () => {
    assert.equal(new BinaryTree().search(1), false);
  });

  it('search works with 0', () => {
    const tree = new BinaryTree();
    tree.insert(0);
    assert.equal(tree.search(0), true);
  });

  it('every node respects the ordering rule', () => {
    assertValidBst(buildSampleTree());
  });

  it('inOrder of any insertion order comes out sorted', () => {
    const random = seededRandom(42);
    const values = Array.from({ length: 300 }, (_, i) => i + 1);
    const tree = new BinaryTree();
    for (const value of shuffled(values, random)) tree.insert(value);
    assert.deepEqual(tree.inOrder(), values);
    assertValidBst(tree);
  });
});

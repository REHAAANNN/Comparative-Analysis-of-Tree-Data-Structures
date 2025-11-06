// export async function POST(req) {
//   const body = await req.json();
//   const data = body.data;
//   const searchKey = body.searchKey;

//   const now = () => performance.now();

//   // --------------- AVL TREE ---------------
//   class AVLNode {
//     constructor(key) {
//       this.key = key;
//       this.height = 1;
//       this.left = null;
//       this.right = null;
//     }
//   }

//   const height = (node) => node ? node.height : 0;
//   const getBalance = (node) => node ? height(node.left) - height(node.right) : 0;

//   const rightRotate = (y) => {
//     const x = y.left;
//     y.left = x.right;
//     x.right = y;
//     y.height = Math.max(height(y.left), height(y.right)) + 1;
//     x.height = Math.max(height(x.left), height(x.right)) + 1;
//     return x;
//   };

//   const leftRotate = (x) => {
//     const y = x.right;
//     x.right = y.left;
//     y.left = x;
//     x.height = Math.max(height(x.left), height(x.right)) + 1;
//     y.height = Math.max(height(y.left), height(y.right)) + 1;
//     return y;
//   };

//   const insertAVL = (node, key) => {
//     if (!node) return new AVLNode(key);
//     if (key < node.key) node.left = insertAVL(node.left, key);
//     else if (key > node.key) node.right = insertAVL(node.right, key);
//     else return node;
//     node.height = 1 + Math.max(height(node.left), height(node.right));
//     const balance = getBalance(node);

//     if (balance > 1 && key < node.left.key) return rightRotate(node);
//     if (balance < -1 && key > node.right.key) return leftRotate(node);
//     if (balance > 1 && key > node.left.key) {
//       node.left = leftRotate(node.left);
//       return rightRotate(node);
//     }
//     if (balance < -1 && key < node.right.key) {
//       node.right = rightRotate(node.right);
//       return leftRotate(node);
//     }

//     return node;
//   };

//   const searchAVL = (root, key) => {
//     if (!root) return false;
//     if (root.key === key) return true;
//     return key < root.key ? searchAVL(root.left, key) : searchAVL(root.right, key);
//   };

//   const treeHeight = (root) => root ? Math.max(treeHeight(root.left), treeHeight(root.right)) + 1 : 0;

//   // --------------- BST ---------------
//   class BSTNode {
//     constructor(key) {
//       this.key = key;
//       this.left = null;
//       this.right = null;
//     }
//   }

//   const insertBST = (root, key) => {
//     if (!root) return new BSTNode(key);
//     if (key < root.key) root.left = insertBST(root.left, key);
//     else if (key > root.key) root.right = insertBST(root.right, key);
//     return root;
//   };

//   const searchBST = (root, key) => {
//     if (!root) return false;
//     if (root.key === key) return true;
//     return key < root.key ? searchBST(root.left, key) : searchBST(root.right, key);
//   };

//   const treeHeightBST = (root) => root ? Math.max(treeHeightBST(root.left), treeHeightBST(root.right)) + 1 : 0;

//   // --------------- Heap ---------------
//   class Heap {
//     constructor() {
//       this.heap = [];
//     }

//     insert(k) {
//       this.heap.push(k);
//       this.heap.sort((a, b) => b - a);
//     }

//     deleteMax() {
//       this.heap.shift();
//     }

//     search(key) {
//       return this.heap.includes(key);
//     }

//     height() {
//       return Math.ceil(Math.log2(this.heap.length + 1));
//     }
//   }

//   // --------------- Performance Testing ---------------
//   let start;
//   let avlRoot = null;
//   start = now();
//   data.forEach(x => avlRoot = insertAVL(avlRoot, x));
//   const avlInsert = now() - start;

//   start = now();
//   searchAVL(avlRoot, searchKey);
//   const avlSearch = now() - start;

//   start = now();
//   insertAVL(avlRoot, searchKey); // Simulate delete operation
//   const avlDelete = now() - start;

//   const avlHeight = treeHeight(avlRoot);

//   // BST Performance
//   let bstRoot = null;
//   start = now();
//   data.forEach(x => bstRoot = insertBST(bstRoot, x));
//   const bstInsert = now() - start;

//   start = now();
//   searchBST(bstRoot, searchKey);
//   const bstSearch = now() - start;

//   start = now();
//   insertBST(bstRoot, searchKey); // Simulate delete operation
//   const bstDelete = now() - start;

//   const bstHeight = treeHeightBST(bstRoot);

//   // Heap Performance
//   const heap = new Heap();
//   start = now();
//   data.forEach(x => heap.insert(x));
//   const heapInsert = now() - start;

//   start = now();
//   heap.search(searchKey);
//   const heapSearch = now() - start;

//   start = now();
//   heap.deleteMax(); // Simulate delete operation
//   const heapDelete = now() - start;

//   const heapHeight = heap.height();

//   // --------------- Report Generation ---------------
//   const trees = [
//     { name: "AVL Tree", insert: avlInsert, search: avlSearch, delete: avlDelete, height: avlHeight },
//     { name: "BST", insert: bstInsert, search: bstSearch, delete: bstDelete, height: bstHeight },
//     { name: "Heap", insert: heapInsert, search: heapSearch, delete: heapDelete, height: heapHeight }
//   ];

//   const best = trees.reduce((a, b) => (a.insert + a.search < b.insert + b.search ? a : b));

//   return Response.json({ trees, bestTree: best.name });
// }


export async function POST(req) {
  const body = await req.json();
  const data = body.data;
  const searchKey = body.searchKey;

  const now = () => performance.now();

  // --------------- AVL TREE ---------------
  class AVLNode {
    constructor(key) {
      this.key = key;
      this.height = 1;
      this.left = null;
      this.right = null;
    }
  }

  const height = (node) => node ? node.height : 0;
  const getBalance = (node) => node ? height(node.left) - height(node.right) : 0;

  const rightRotate = (y) => {
    const x = y.left;
    y.left = x.right;
    x.right = y;
    y.height = Math.max(height(y.left), height(y.right)) + 1;
    x.height = Math.max(height(x.left), height(x.right)) + 1;
    return x;
  };

  const leftRotate = (x) => {
    const y = x.right;
    x.right = y.left;
    y.left = x;
    x.height = Math.max(height(x.left), height(x.right)) + 1;
    y.height = Math.max(height(y.left), height(y.right)) + 1;
    return y;
  };

  const insertAVL = (node, key) => {
    if (!node) return new AVLNode(key);
    if (key < node.key) node.left = insertAVL(node.left, key);
    else if (key > node.key) node.right = insertAVL(node.right, key);
    else return node;

    node.height = 1 + Math.max(height(node.left), height(node.right));
    const balance = getBalance(node);

    if (balance > 1 && key < node.left.key) return rightRotate(node);
    if (balance < -1 && key > node.right.key) return leftRotate(node);
    if (balance > 1 && key > node.left.key) {
      node.left = leftRotate(node.left);
      return rightRotate(node);
    }
    if (balance < -1 && key < node.right.key) {
      node.right = rightRotate(node.right);
      return leftRotate(node);
    }

    return node;
  };

  const searchAVL = (root, key) => {
    if (!root) return false;
    if (root.key === key) return true;
    return key < root.key ? searchAVL(root.left, key) : searchAVL(root.right, key);
  };

  const treeHeight = (root) => root ? Math.max(treeHeight(root.left), treeHeight(root.right)) + 1 : 0;

  // --------------- BST ---------------
  class BSTNode {
    constructor(key) {
      this.key = key;
      this.left = null;
      this.right = null;
    }
  }

  const insertBST = (root, key) => {
    if (!root) return new BSTNode(key);
    if (key < root.key) root.left = insertBST(root.left, key);
    else if (key > root.key) root.right = insertBST(root.right, key);
    return root;
  };

  const searchBST = (root, key) => {
    if (!root) return false;
    if (root.key === key) return true;
    return key < root.key ? searchBST(root.left, key) : searchBST(root.right, key);
  };

  const treeHeightBST = (root) => root ? Math.max(treeHeightBST(root.left), treeHeightBST(root.right)) + 1 : 0;

  // --------------- Heap ---------------
  class Heap {
    constructor() {
      this.heap = [];
    }

    insert(k) {
      this.heap.push(k);
      this._heapifyUp();
    }

    _heapifyUp() {
      let idx = this.heap.length - 1;
      while (idx > 0) {
        const parentIdx = Math.floor((idx - 1) / 2);
        if (this.heap[parentIdx] >= this.heap[idx]) break;
        [this.heap[parentIdx], this.heap[idx]] = [this.heap[idx], this.heap[parentIdx]];
        idx = parentIdx;
      }
    }

    deleteMax() {
      if (this.heap.length === 0) return null;
      if (this.heap.length === 1) return this.heap.pop();
      const max = this.heap[0];
      this.heap[0] = this.heap.pop();
      this._heapifyDown();
      return max;
    }

    _heapifyDown() {
      let idx = 0;
      const len = this.heap.length;
      while (true) {
        let left = 2 * idx + 1;
        let right = 2 * idx + 2;
        let largest = idx;
        if (left < len && this.heap[left] > this.heap[largest]) largest = left;
        if (right < len && this.heap[right] > this.heap[largest]) largest = right;
        if (largest === idx) break;
        [this.heap[idx], this.heap[largest]] = [this.heap[largest], this.heap[idx]];
        idx = largest;
      }
    }

    search(val) {
      return this.heap.includes(val);
    }

    height() {
      return Math.ceil(Math.log2(this.heap.length + 1));
    }
  }

  // --------------- B-TREE ---------------
  class BTreeNode {
    constructor(t, leaf) {
      this.t = t;
      this.leaf = leaf;
      this.keys = [];
      this.children = [];
    }

    insertNonFull(k) {
      let i = this.keys.length - 1;
      if (this.leaf) {
        while (i >= 0 && this.keys[i] > k) {
          i--;
        }
        this.keys.splice(i + 1, 0, k);
      } else {
        while (i >= 0 && this.keys[i] > k) {
          i--;
        }
        if (this.children[i + 1].keys.length === 2 * this.t - 1) {
          this.splitChild(i + 1);
          if (this.keys[i + 1] < k) i++;
        }
        this.children[i + 1].insertNonFull(k);
      }
    }

    splitChild(i) {
      const y = this.children[i];
      const z = new BTreeNode(y.t, y.leaf);
      const t = this.t;

      z.keys = y.keys.splice(t);
      if (!y.leaf) {
        z.children = y.children.splice(t);
      }
      this.children.splice(i + 1, 0, z);
      this.keys.splice(i, 0, y.keys.pop());
    }

    search(k) {
      let i = 0;
      while (i < this.keys.length && k > this.keys[i]) i++;
      if (i < this.keys.length && this.keys[i] === k) return true;
      if (this.leaf) return false;
      return this.children[i].search(k);
    }

    height() {
      if (this.leaf) return 1;
      return 1 + this.children[0].height();
    }
  }

  class BTree {
    constructor(t) {
      this.root = new BTreeNode(t, true);
      this.t = t;
    }

    insert(k) {
      const r = this.root;
      if (r.keys.length === 2 * this.t - 1) {
        const s = new BTreeNode(this.t, false);
        s.children.push(r);
        s.splitChild(0);
        this.root = s;
        s.insertNonFull(k);
      } else {
        r.insertNonFull(k);
      }
    }

    search(k) {
      return this.root.search(k);
    }

    height() {
      return this.root.height();
    }
  }

  // --------------- Performance Testing ---------------
  let start;
  let avlRoot = null;
  start = now();
  data.forEach(x => avlRoot = insertAVL(avlRoot, x));
  const avlInsert = now() - start;

  start = now();
  searchAVL(avlRoot, searchKey);
  const avlSearch = now() - start;

  start = now();
  insertAVL(avlRoot, searchKey);
  const avlDelete = now() - start;

  const avlHeight = treeHeight(avlRoot);

  let bstRoot = null;
  start = now();
  data.forEach(x => bstRoot = insertBST(bstRoot, x));
  const bstInsert = now() - start;

  start = now();
  searchBST(bstRoot, searchKey);
  const bstSearch = now() - start;

  start = now();
  insertBST(bstRoot, searchKey);
  const bstDelete = now() - start;

  const bstHeight = treeHeightBST(bstRoot);

  const heap = new Heap();
  start = now();
  data.forEach(x => heap.insert(x));
  const heapInsert = now() - start;

  start = now();
  heap.search(searchKey);
  const heapSearch = now() - start;

  start = now();
  heap.deleteMax();
  const heapDelete = now() - start;

  const heapHeight = heap.height();

  const btree = new BTree(3);
  start = now();
  data.forEach(x => btree.insert(x));
  const btreeInsert = now() - start;

  start = now();
  btree.search(searchKey);
  const btreeSearch = now() - start;

  start = now();
  btree.insert(searchKey);
  const btreeDelete = now() - start;

  const btreeHeight = btree.height();

  const trees = [
    { name: "AVL Tree", insert: avlInsert, search: avlSearch, delete: avlDelete, height: avlHeight },
    { name: "BST", insert: bstInsert, search: bstSearch, delete: bstDelete, height: bstHeight },
    { name: "Heap", insert: heapInsert, search: heapSearch, delete: heapDelete, height: heapHeight },
    { name: "B-Tree", insert: btreeInsert, search: btreeSearch, delete: btreeDelete, height: btreeHeight }
  ];

  const best = trees.reduce((a, b) => (a.insert + a.search < b.insert + b.search ? a : b));

  return Response.json({ trees, bestTree: best.name });
}
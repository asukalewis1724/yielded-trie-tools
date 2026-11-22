export class Trie {
  #root;

  constructor() {
    this.#root = new Map();
  }

  /**
   * Adds a string to the trie.
   * @param {string} word
   */
  insert(word) {
    let node = this.#root;
    for (const ch of word) {
      if (!node.has(ch)) {
        node.set(ch, new Map());
      }
      node = node.get(ch);
    }
    node.set('$', null);
  }

  /**
   * Checks if the exact string exists in the trie.
   * @param {string} word
   * @returns {boolean}
   */
  has(word) {
    let node = this.#root;
    for (const ch of word) {
      if (!node.has(ch)) {
        return false;
      }
      node = node.get(ch);
    }
    return node.has('$');
  }

  /**
   * Returns true if any string in the trie starts with the given prefix.
   * @param {string} prefix
   * @returns {boolean}
   */
  startsWith(prefix) {
    let node = this.#root;
    for (const ch of prefix) {
      if (!node.has(ch)) {
        return false;
      }
      node = node.get(ch);
    }
    return true;
  }

  /**
   * Removes a string from the trie. Returns true if the string was present.
   * @param {string} word
   * @returns {boolean}
   */
  delete(word) {
    const path = [];
    let node = this.#root;
    for (const ch of word) {
      if (!node.has(ch)) {
        return false;
      }
      path.push([node, ch]);
      node = node.get(ch);
    }
    if (!node.has('$')) {
      return false;
    }
    node.delete('$');
    // Prune nodes that are no longer part of any word.
    for (let i = path.length - 1; i >= 0; i--) {
      const [parent, ch] = path[i];
      const child = parent.get(ch);
      if (child.size === 0) {
        parent.delete(ch);
      } else {
        break;
      }
    }
    return true;
  }
}

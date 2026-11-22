import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Trie } from '../src/core.js';

test('empty trie has no words and no prefixes', () => {
  const trie = new Trie();
  assert.equal(trie.has(''), false);
  assert.equal(trie.has('a'), false);
  assert.equal(trie.startsWith(''), true); // empty prefix matches everything
  assert.equal(trie.startsWith('a'), false);
});

test('insert and has exact words', () => {
  const trie = new Trie();
  trie.insert('apple');
  trie.insert('app');
  assert.equal(trie.has('apple'), true);
  assert.equal(trie.has('app'), true);
  assert.equal(trie.has('ap'), false);
  assert.equal(trie.has('apples'), false);
});

test('startsWith detects prefixes', () => {
  const trie = new Trie();
  trie.insert('apple');
  trie.insert('banana');
  assert.equal(trie.startsWith('app'), true);
  assert.equal(trie.startsWith('appl'), true);
  assert.equal(trie.startsWith('apple'), true);
  assert.equal(trie.startsWith('ban'), true);
  assert.equal(trie.startsWith('band'), false);
  assert.equal(trie.startsWith('a'), true);
  assert.equal(trie.startsWith('b'), true);
  assert.equal(trie.startsWith('c'), false);
});

test('delete removes exact word and updates has', () => {
  const trie = new Trie();
  trie.insert('apple');
  trie.insert('app');
  assert.equal(trie.delete('apple'), true);
  assert.equal(trie.has('apple'), false);
  assert.equal(trie.has('app'), true);
  assert.equal(trie.delete('apple'), false);
});

test('delete prunes nodes that are no longer needed', () => {
  const trie = new Trie();
  trie.insert('apple');
  trie.delete('apple');
  assert.equal(trie.has('apple'), false);
  assert.equal(trie.startsWith('a'), false);
  assert.equal(trie.startsWith(''), true);
});

test('delete does not prune shared prefixes', () => {
  const trie = new Trie();
  trie.insert('apple');
  trie.insert('app');
  trie.delete('apple');
  assert.equal(trie.has('app'), true);
  assert.equal(trie.startsWith('app'), true);
  assert.equal(trie.startsWith('appl'), false);
});

test('insert duplicate word is idempotent', () => {
  const trie = new Trie();
  trie.insert('hello');
  trie.insert('hello');
  assert.equal(trie.has('hello'), true);
  assert.equal(trie.delete('hello'), true);
  assert.equal(trie.has('hello'), false);
});

test('empty string can be inserted and deleted', () => {
  const trie = new Trie();
  trie.insert('');
  assert.equal(trie.has(''), true);
  assert.equal(trie.startsWith(''), true);
  assert.equal(trie.delete(''), true);
  assert.equal(trie.has(''), false);
});

test('delete of non-existent word returns false and does not modify trie', () => {
  const trie = new Trie();
  trie.insert('cat');
  assert.equal(trie.delete('car'), false);
  assert.equal(trie.has('cat'), true);
  assert.equal(trie.startsWith('ca'), true);
});

test('delete of prefix that is not a word returns false', () => {
  const trie = new Trie();
  trie.insert('apple');
  assert.equal(trie.delete('app'), false);
  assert.equal(trie.has('apple'), true);
});

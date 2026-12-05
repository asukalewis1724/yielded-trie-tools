# yielded-trie-tools

A dynamic set of strings stored character by character, supporting prefix queries and deletion.

## Usage

```javascript
import { Trie } from './src/core.js';

const trie = new Trie();
trie.insert('apple');
trie.insert('app');

trie.has('apple');      // true
trie.has('ap');         // false
trie.startsWith('app'); // true
trie.startsWith('ban'); // false

trie.delete('apple');   // true
trie.has('apple');      // false
trie.has('app');        // true
```

## Why this exists

A trie stores strings character by character, so prefix lookups are naturally fast and deletion can prune unused branches. The trade-off is memory: each character may allocate a new map node. For small to medium sets this is fine; for very large sets a more compact structure (e.g., a DAWG) may be preferable.

## Edge cases

- The empty string is a valid key. Inserting `''` makes `has('')` return `true`, and `startsWith('')` always returns `true` (the empty prefix matches everything).
- Deleting a word that is a prefix of another word only removes the word marker; the branch remains for the longer word.
- Deleting a word that does not exist returns `false` and leaves the trie unchanged.

## Design notes

The window stores values eagerly rather than keeping running aggregates. Running
sums drift with floating point over long streams, and recomputing from a small
buffer is cheap enough that the drift is not worth the speed.

## Performance

The window keeps a bounded buffer, so `push` is constant time and memory does not
grow with the length of the stream. `peak` and `trough` are linear in the window
size, which is the trade that keeps `push` cheap.


import { readFileSync } from 'node:fs'

import { LocalFile } from 'generic-filehandle2'
import { expect, it } from 'vitest'

import Trix from '../src/index.ts'

// roundtrip.ix and .ixx are ixixx 3.1.1's output for roundtrip.txt, whose words
// mix case, accents, CJK and astral characters. its second checkpoint follows
// multi-byte lines, so a character offset would miss
it('finds every word of an index ixixx wrote', async () => {
  const data = (ext: string) => `test/testData/roundtrip.${ext}`
  const trix = new Trix(new LocalFile(data('ixx')), new LocalFile(data('ix')))
  const lines = readFileSync(data('txt'), 'utf8').trim().split('\n')
  for (const line of lines) {
    const [record, ...words] = line.split(' ')
    for (const word of words) {
      expect(await trix.search(word)).toEqual([[word.toLowerCase(), record]])
    }
  }
}, 60_000)

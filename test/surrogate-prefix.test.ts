import { describe, expect, it } from 'vitest'

import Trix from '../src/index.ts'
import { makeIxx } from './make-ixx.ts'

function file(text: string) {
  const data = Buffer.from(text)
  return {
    read: (length: number, position: number) =>
      Promise.resolve(data.subarray(position, position + length)),
    readFile: () => Promise.resolve(data.toString('utf8')),
  }
}

// ixixx cuts an ixx prefix at a utf-16 length, which can split a surrogate pair.
// the half is written as U+FFFD, so both of these prefixes read `abcd\uFFFD`
describe('ixx prefix that splits a surrogate pair', () => {
  const lines = ['abcd😀 gene1,1', 'abcd𠀀 gene2,1']
  const trix = new Trix(
    file(makeIxx(lines)),
    file(lines.map(line => `${line}\n`).join('')),
  )

  it.each([
    ['abcd😀', 'gene1'],
    ['abcd𠀀', 'gene2'],
  ])('finds %s', async (term, record) => {
    expect(await trix.search(term)).toEqual([[term, record]])
  })
})

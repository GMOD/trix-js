import { expect, it } from 'vitest'

import Trix from '../src/index.ts'

it('keeps a comma that belongs to the record id', async () => {
  const ix = Buffer.from('gene chr1:1,000,1\n')
  const trix = new Trix(
    { read: () => Promise.resolve(ix), readFile: () => Promise.resolve('') },
    { read: () => Promise.resolve(ix), readFile: () => Promise.resolve('') },
  )
  expect(await trix.search('gene')).toEqual([['gene', 'chr1:1,000']])
})

import assert from 'node:assert/strict'
import { test } from 'node:test'
import { mix, ramp } from './ramp.ts'

test('ramp and mix', () => {
  assert.equal(ramp(0, [1, 3], [10, 20]), 10)
  assert.equal(ramp(2, [1, 3], [10, 20]), 15)
  assert.equal(ramp(3, [1, 3, 5], [10, 20, 0]), 20)
  assert.equal(ramp(9, [1, 3, 5], [10, 20, 0]), 0)
  assert.equal(mix(2, [1, 3], ['#000000', '#FF8000']), 'rgb(128 64 0)')
})

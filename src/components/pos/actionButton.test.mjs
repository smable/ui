import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ACTION_SIZE } from './actionButton.ts'

test('Zaplatit podle navrhu: 56 / 60 / 64 px', () => {
  assert.match(ACTION_SIZE.pay.sm, /h-14\b/)
  assert.match(ACTION_SIZE.pay.md, /h-\[60px\]/)
  assert.match(ACTION_SIZE.pay.lg, /h-16\b/)
  assert.match(ACTION_SIZE.pay.lg, /rounded-\[18px\]/)
})

test('tlacitka uctu: 52 px, na tabletu 64 px, nikdy pod 44 px', () => {
  assert.match(ACTION_SIZE.soft.md, /h-\[52px\]/)
  assert.match(ACTION_SIZE.soft.lg, /h-16\b/)
  assert.match(ACTION_SIZE.soft.sm, /h-12\b/)
})

test('kazda velikost ma jedinou vysku, radius a pismo', () => {
  for (const kind of ['soft', 'pay']) {
    for (const size of ['sm', 'md', 'lg']) {
      const cls = ACTION_SIZE[kind][size].split(' ')
      assert.equal(cls.filter((c) => c.startsWith('h-')).length, 1)
      assert.equal(cls.filter((c) => c.startsWith('rounded-')).length, 1)
      assert.equal(cls.filter((c) => c.startsWith('text-[')).length, 1)
    }
  }
})

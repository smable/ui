import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readableTextClass, softTint } from './color.ts'

test('jemny ton: 18 % barvy na bilem po kanalech', () => {
  assert.equal(softTint('#000000'), '#d1d1d1')
  assert.equal(softTint('#FFFFFF'), '#ffffff')
  assert.equal(softTint('#7B4F37'), '#e7dfdb')
  assert.equal(softTint('#009688'), '#d1ecea')
  assert.equal(softTint('#525252'), '#e0e0e0')
})

test('jemny ton zaokrouhluje pul nahoru jako navrh (Math.round)', () => {
  assert.equal(softTint('#1e1e1e'), '#d7d7d7')
  assert.equal(softTint('#e6e6e6'), '#fbfbfb')
})

test('jemny ton bez mrizky a s mezerami', () => {
  assert.equal(softTint(' 7b4f37 '), '#e7dfdb')
})

test('neplatna barva = null', () => {
  for (const v of [null, undefined, '', 'red', '#abc', '#12345g', '#1234567']) assert.equal(softTint(v), null)
})

test('citelny text na plne barve', () => {
  assert.equal(readableTextClass('#FFEB3B'), 'text-neutral-900')
  assert.equal(readableTextClass('#7B4F37'), 'text-white')
  assert.equal(readableTextClass(null), 'text-white')
})

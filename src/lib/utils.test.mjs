import assert from 'node:assert/strict'
import {test} from 'node:test'
import {cn} from './utils.ts'

test('combines conditional and nested class values', () => {
    assert.equal(cn('block', ['font-bold', false], {hidden: false, 'text-sm': true}), 'block font-bold text-sm')
})

test('resolves conflicting Tailwind classes without removing distinct variants', () => {
    assert.equal(cn('p-2 hover:p-2', 'p-4', 'hover:p-4', 'focus:p-1'), 'p-4 hover:p-4 focus:p-1')
})

test('merges type sizes independently of text colors', () => {
    assert.equal(cn('text-label-md', 'text-on-accent'), 'text-label-md text-on-accent')
    assert.equal(cn('text-ink text-display-lg', 'text-muted'), 'text-display-lg text-muted')
    assert.equal(cn('text-mono-sm text-muted', 'text-label-sm'), 'text-muted text-label-sm')
})

test('respects layout and control overrides on the custom scale', () => {
    assert.equal(
        cn('max-w-page px-gutter rounded-control', 'max-w-reading px-4 rounded-control-rect'),
        'max-w-reading px-4 rounded-control-rect'
    )
})

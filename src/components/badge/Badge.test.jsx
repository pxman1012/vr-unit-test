// Badge.test.jsx
import { render, screen } from '@testing-library/react'
import Badge from "./Badge"
import { expect } from 'vitest'

test('render Badge not error', () => {
    render(<Badge type="success" label="Success" />)
})

test('display label correct', () => {
    render(<Badge type="success" label="Success" />)
    expect(screen.getByText('Success')).toBeInTheDocument()
})

test('color text for success type', () => {
    render(<Badge type="success" label="Success" />)
    const element = screen.getByText('Success')
    expect(element.style.color).toBe('green')
})

test('color text for error type', () => {
    render(<Badge type="error" label="Error" />)
    const element = screen.getByText('Error')
    expect(element.style.color).toBe('red')
})
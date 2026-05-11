// src/hooks/useCounter.test.js
import { renderHook, act } from '@testing-library/react'
import useCounter from './useCounter'
import { test } from 'vitest'

// ─── TEST 1: Giá trị khởi tạo ─────────────────────────────
test('khởi tạo với giá trị mặc định là 0', () => {
    const { result } = renderHook(() => useCounter())

    expect(result.current.count).toBe(0)
})

test('khởi tạo với initialValue được truyền vào', () => {
    const { result } = renderHook(() => useCounter(10))

    expect(result.current.count).toBe(10)
})

// ─── TEST 2: increment ────────────────────────────────────
test('increment → count tăng lên 1', () => {
    const { result } = renderHook(() => useCounter())

    act(() => result.current.increment())

    expect(result.current.count).toBe(1)
})

// ─── TEST 3: decrement ────────────────────────────────────
test('decrement → count giảm xuống 1', () => {
    const { result } = renderHook(() => useCounter())

    act(() => result.current.decrement())

    expect(result.current.count).toBe(-1)
})

// ─── TEST 4: reset ────────────────────────────────────────
test('reset → count về initialValue', () => {
    const { result } = renderHook(() => useCounter(5))

    act(() => result.current.increment())
    act(() => result.current.increment())
    act(() => result.current.reset())

    expect(result.current.count).toBe(5) // về 5, không phải 0
})

// src/hooks/useFetch.test.js
import { renderHook, waitFor } from '@testing-library/react'
import useFetch from './useFetch'

const mockData = { id: 1, name: 'Alice' }

afterEach(() => vi.restoreAllMocks())

// ─── TEST 1: Loading state ban đầu ───────────────────────
test('loading = true khi bắt đầu fetch', () => {
    vi.spyOn(global, 'fetch').mockImplementation(() => new Promise(() => { }))

    const { result } = renderHook(() => useFetch('https://api.example.com/user'))

    expect(result.current.loading).toBe(true)
    expect(result.current.data).toBe(null)
})

// ─── TEST 2: Fetch thành công ─────────────────────────────
test('trả về data sau khi fetch thành công', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValue({
        json: () => Promise.resolve(mockData)
    })

    const { result } = renderHook(() => useFetch('https://api.example.com/user'))

    await waitFor(() => {
        expect(result.current.loading).toBe(false)
        expect(result.current.data).toEqual(mockData)
        expect(result.current.error).toBe(null)
    })
})

// ─── TEST 3: Fetch thất bại ───────────────────────────────
test('trả về error khi fetch thất bại', async () => {
    vi.spyOn(global, 'fetch').mockRejectedValue(new Error('Network error'))

    const { result } = renderHook(() => useFetch('https://api.example.com/user'))

    await waitFor(() => {
        expect(result.current.loading).toBe(false)
        expect(result.current.error).toBe('Network error')
        expect(result.current.data).toBe(null)
    })
})
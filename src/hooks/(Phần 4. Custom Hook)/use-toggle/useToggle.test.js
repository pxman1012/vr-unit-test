import { test } from "vitest"
import useToggle from "./useToggle"
import { act, renderHook } from "@testing-library/react"

test('useToggle khởi tạo với giá trị mặc định là false', () => {
    const { result } = renderHook(() => useToggle())

    expect(result.current.value).toBe(false)
})

test('useToggle khởi tạo với initialValue được truyền vào', () => {
    const { result } = renderHook(() => useToggle(true))

    expect(result.current.value).toBe(true)
})

test('toggle → value đảo ngược', () => {
    const { result } = renderHook(() => useToggle())

    act(() => result.current.toggle())
    expect(result.current.value).toBe(true)

    act(() => result.current.toggle())
    expect(result.current.value).toBe(false)
})

test('setTrue → value = true', () => {
    const { result } = renderHook(() => useToggle())

    act(() => result.current.setTrue())
    expect(result.current.value).toBe(true)

    act(() => result.current.setTrue()) // gọi lại để chắc chắn không bị ảnh hưởng
    expect(result.current.value).toBe(true)
})

test('setFalse → value = false', () => {
    const { result } = renderHook(() => useToggle(true))

    act(() => result.current.setFalse())
    expect(result.current.value).toBe(false)

    act(() => result.current.setFalse()) // gọi lại để chắc chắn không bị ảnh hưởng
    expect(result.current.value).toBe(false)
})


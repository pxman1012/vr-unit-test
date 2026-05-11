## 🔑 2 khái niệm cốt lõi
```
// renderHook → render hook, trả về result
const { result } = renderHook(() => useCounter())

// result.current → giá trị hiện tại của hook
result.current.count      // state
result.current.increment  // function

// act() → bọc bất kỳ thứ gì thay đổi state
act(() => result.current.increment())
// Nếu không có act() → React cảnh báo, state có thể không update
```

## Tổng kết API của renderHook
```
const { result, rerender, unmount } = renderHook(() => useMyHook(props))

result.current        // giá trị hiện tại
rerender({ newProp }) // render lại với props mới
unmount()             // unmount hook (test cleanup)
```

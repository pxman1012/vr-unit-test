// src/components/user-list/UserList.test.jsx
import { render, screen, waitFor } from '@testing-library/react'
import UserList from './UserList'

// ─── DATA GIẢ ─────────────────────────────────────────────
const mockUsers = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
]

// ─── TEST 1: Hiển thị loading ─────────────────────────────
test('hiển thị loading khi đang tải', () => {
    // Mock fetch chưa resolve → giữ loading mãi
    vi.spyOn(global, 'fetch').mockImplementation(
        () => new Promise(() => { })  // promise không bao giờ resolve
    )

    render(<UserList />)

    expect(screen.getByText('Đang tải...')).toBeInTheDocument()
})

// ─── TEST 2: Hiển thị data sau khi tải xong ───────────────
test('hiển thị danh sách user sau khi tải', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValue({
        json: () => Promise.resolve(mockUsers)
    })

    render(<UserList />)

    // waitFor → chờ cho đến khi element xuất hiện
    await waitFor(() => {
        expect(screen.getByText('Alice')).toBeInTheDocument()
        expect(screen.getByText('Bob')).toBeInTheDocument()
    })
})

// ─── TEST 3: Hiển thị lỗi khi fetch thất bại ─────────────
test('hiển thị lỗi khi fetch thất bại', async () => {
    vi.spyOn(global, 'fetch').mockRejectedValue(new Error('Network error'))

    render(<UserList />)

    await waitFor(() => {
        expect(screen.getByText('Không thể tải dữ liệu')).toBeInTheDocument()
    })
})

// ─── CLEANUP: reset mock sau mỗi test ────────────────────
afterEach(() => {
    vi.restoreAllMocks()
})
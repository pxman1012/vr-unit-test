import { afterEach, test, vi } from "vitest";
import PostDetail from "./PostDetail";
import { render, screen, waitFor } from "@testing-library/react";

const mockPost = {
    id: 1,
    title: 'Test Post',
    body: 'This is a test post.',
};

test('hiển thị loading khi đang tải', () => {
    vi.spyOn(global, 'fetch').mockImplementation(
        () => new Promise(() => { }) // promise không bao giờ resolve
    )
    render(<PostDetail id={1} />)

    expect(screen.getByText('Đang tải...')).toBeInTheDocument()
})

test('hiển thị bài viết sau khi tải xong', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValue({
        json: () => Promise.resolve(mockPost)
    })
    render(<PostDetail id={1} />)

    await waitFor(() => {
        expect(screen.getByText('Test Post')).toBeInTheDocument()
        expect(screen.getByText('This is a test post.')).toBeInTheDocument()
    })
})

test('hiển thị lỗi khi fetch thất bại', async () => {
    vi.spyOn(global, 'fetch').mockRejectedValue(new Error('Network error'))
    render(<PostDetail id={1} />)

    await waitFor(() => {
        expect(screen.getByText('Lỗi tải bài viết')).toBeInTheDocument()
    })
})

afterEach(() => {
    vi.restoreAllMocks()
})


// ✅ Mock fetch với vi.spyOn
// ✅ Test loading state
// ✅ Test success state (async)
// ✅ Test error state
// ✅ afterEach cleanup
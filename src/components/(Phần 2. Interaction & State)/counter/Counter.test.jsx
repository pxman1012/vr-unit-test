// src/components/counter/Counter.test.jsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Counter from './Counter'

// ─── SETUP ───────────────────────────────────────────────
// userEvent cần được khởi tạo trước mỗi test
const user = userEvent.setup()

// ─── TEST 1: Hiển thị giá trị ban đầu ────────────────────
test('hiển thị giá trị mặc định là 0', () => {
    render(<Counter />)
    expect(screen.getByTestId('count')).toHaveTextContent('Count: 0')
})

test('hiển thị initialValue được truyền vào', () => {
    render(<Counter initialValue={5} />)
    expect(screen.getByTestId('count')).toHaveTextContent('Count: 5')
})

// ─── TEST 2: Click tăng ───────────────────────────────────
test('click Tăng → count tăng lên 1', async () => {
    render(<Counter />)

    await user.click(screen.getByText('Tăng'))

    expect(screen.getByTestId('count')).toHaveTextContent('Count: 1')
})

// ─── TEST 3: Click nhiều lần ──────────────────────────────
test('click Tăng 3 lần → count = 3', async () => {
    render(<Counter />)

    await user.click(screen.getByText('Tăng'))
    await user.click(screen.getByText('Tăng'))
    await user.click(screen.getByText('Tăng'))

    expect(screen.getByTestId('count')).toHaveTextContent('Count: 3')
})

// ─── TEST 4: Click giảm ───────────────────────────────────
test('click Giảm → count giảm xuống 1', async () => {
    render(<Counter />)

    await user.click(screen.getByText('Giảm'))

    expect(screen.getByTestId('count')).toHaveTextContent('Count: -1')
})

// ─── TEST 5: Reset ────────────────────────────────────────
test('click Reset → count về 0', async () => {
    render(<Counter />)

    await user.click(screen.getByText('Tăng'))
    await user.click(screen.getByText('Tăng'))
    await user.click(screen.getByText('Reset'))

    expect(screen.getByTestId('count')).toHaveTextContent('Count: 0')
})
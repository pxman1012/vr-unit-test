import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import ToggleButton from "./ToggleButton"

// user đặt ngoài → dùng chung cho tất cả test trong file
const user = userEvent.setup()  // ✅ bạn đang làm đúng

// Nếu muốn mỗi test độc lập hoàn toàn thì đặt trong beforeEach
// → chưa cần quan tâm ở level này

test('hiển thị OFF khi khởi tạo', () => {
    render(<ToggleButton />)
    expect(screen.getByRole('button')).toHaveTextContent('OFF')
})

test('click 1 lần → hiển thị ON', async () => {
    render(<ToggleButton />)
    await user.click(screen.getByRole('button'))
    expect(screen.getByRole('button')).toHaveTextContent('ON')
})

test('click 2 lần → hiển thị OFF', async () => {
    render(<ToggleButton />)
    await user.click(screen.getByRole('button'))
    await user.click(screen.getByRole('button'))
    expect(screen.getByRole('button')).toHaveTextContent('OFF')
})
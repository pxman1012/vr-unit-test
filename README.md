# React + Vite

```
npm install --save-dev jest @testing-library/react @testing-library/jest-dom @testing-library/user-event jest-environment-jsdom babel-jest @babel/core @babel/preset-env @babel/preset-react
```

```
// vite.config.js — thêm vào
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
})
```

```
// src/setupTests.js
import '@testing-library/jest-dom'
```

```
// package.json
"test": "vitest"
```

## Nhìn vào 1 file → tự hỏi 5 câu này:

```
1. RENDER    → Text, button, input nào quan trọng với user?
2. PROPS     → isLoading, isError, isDisabled, data... → UI thay đổi đúng không?
3. STATE     → useState/useReducer → UI phản ứng đúng không?
4. ACTION    → Click, type, submit, select... → kết quả đúng không?
5. ASYNC     → Loading / Success / Error
6. EDGE CASE → null, undefined, rỗng, số âm, chuỗi dài, ký tự đặc biệt
```

```
1-3 → test đầu tiên, nền tảng
4-5 → test tiếp, hay có bug nhất
6   → test cuối, chặn bug production
```

### Test những thứ có thể sai và user chịu hậu quả.

```
Hiển thị sai    → user thấy thông tin sai
Không click được → user không làm được gì
Gọi API sai     → user mất data
Crash           → user thoát app
```

### Còn những thứ này thì không cần test:

```
❌ CSS, màu sắc, font
❌ Text tĩnh không có logic
❌ Thư viện bên ngoài (họ đã tự test rồi)
❌ Những thứ quá hiển nhiên không thể sai
```

### Test behavior (hành vi), không test implementation (cách làm).

### User không quan tâm code bên trong viết thế nào — họ chỉ quan tâm app hoạt động đúng không.

// Badge.jsx
export default function Badge({ type, label }) {
    const color = type === 'success' ? 'green' : 'red';
    return <span style={{ color }}>{label}</span>;
}
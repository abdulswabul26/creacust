// variant="dark": black pill with a green underline (for white cards)
// variant="outline": bordered pill (for the black background)
export default function Tag({ children, variant = 'dark', style }) {
  const base = {
    display: 'inline-block', padding: '7px 16px', borderRadius: 999, fontSize: 11,
    fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase',
  };
  const look = variant === 'dark'
    ? { background: '#000', color: '#fff', boxShadow: 'inset 0 -3px 0 #9DEB00' }
    : { border: '1px solid #3a3a3a' };
  return <span style={{ ...base, ...look, ...style }}>{children}</span>;
}
const top = [
  ['Custom Software', 'outline'],
  ['Digital Solutions', 'solid'],
];;
const bottom = ['Web Apps', 'Mobile Apps', 'Software', 'Cloud', 'Security', 'Automation', 'Digital'];

const star = { color: '#9DEB00', paddingRight: 36 };

export default function Marquee() {
  return (
    <div style={{ position: 'relative', height: 250, overflow: 'hidden', background: '#000' }}>
      <div className="ix-a" aria-hidden="true"
        style={{ position: 'absolute', top: 18, left: 0, display: 'flex', whiteSpace: 'nowrap', width: 'max-content', fontSize: 84, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, textTransform: 'uppercase' }}>
        {[0, 1].flatMap((round) =>
          top.map(([text, kind]) => (
            <span key={round + text} style={{ display: 'flex' }}>
              <span style={kind === 'outline'
                ? { WebkitTextStroke: '2px #fff', color: 'transparent', paddingRight: 36 }
                : { color: '#fff', paddingRight: 36 }}>{text}</span>
              <span style={star}>*</span>
            </span>
          ))
        )}
      </div>

      <div style={{ position: 'absolute', top: 112, left: '-4%', width: '108%', transform: 'rotate(3deg)', background: '#9DEB00', overflow: 'hidden', padding: '14px 0' }}>
        <div className="ix-b" aria-hidden="true"
          style={{ display: 'flex', whiteSpace: 'nowrap', width: 'max-content', fontSize: 30, fontWeight: 800, letterSpacing: '.01em', color: '#000', textTransform: 'uppercase', lineHeight: 1 }}>
          {[0, 1].flatMap((round) =>
            bottom.map((text) => (
              <span key={round + text} style={{ display: 'flex' }}>
                <span style={{ paddingRight: 40 }}>{text}</span>
                <span style={{ paddingRight: 40 }}>*</span>
              </span>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
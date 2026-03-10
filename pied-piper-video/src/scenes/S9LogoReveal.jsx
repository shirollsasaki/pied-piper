import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { monoFont, serifFont } from '../fonts.jsx';

const PPLogo = ({ scale = 1 }) => (
  <svg viewBox="0 0 110 70" width={110 * scale} height={70 * scale} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* P */}
    <rect x="0"  y="0"  width="10" height="50" fill="#fff" />
    <rect x="10" y="0"  width="22" height="10" fill="#fff" />
    <rect x="32" y="10" width="10" height="20" fill="#fff" />
    <rect x="10" y="30" width="22" height="10" fill="#fff" />
    {/* P */}
    <rect x="55" y="0"  width="10" height="50" fill="#fff" />
    <rect x="65" y="0"  width="22" height="10" fill="#fff" />
    <rect x="87" y="10" width="10" height="20" fill="#fff" />
    <rect x="65" y="30" width="22" height="10" fill="#fff" />
    {/* Green accent bar */}
    <rect x="0"  y="60" width="100" height="4" fill="#00ff41" />
  </svg>
);

// Scene 9 — Deep sky. Logo + brand name reveal. Hold.
// 1140–1350f (7s)
export const S9LogoReveal = ({ from }) => {
  const f = useCurrentFrame() - from;
  const { fps } = useVideoConfig();
  const dur = 210;

  const bgOp    = interpolate(f, [0, 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const logoScale = spring({ frame: f - 15, fps, config: { damping: 18, stiffness: 70 }, from: 0.6, to: 1 });
  const logoOp  = interpolate(f, [15, 45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const tagOp   = interpolate(f, [30, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const titleOp = interpolate(f, [50, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const titleY  = interpolate(f, [50, 80], [18, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const subOp   = interpolate(f, [85, 115], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{
      width:'100%', height:'100%', position:'relative', overflow:'hidden',
      opacity: bgOp,
    }}>
      {/* Deep midnight-to-blue sky */}
      <div style={{
        position:'absolute', inset: 0,
        background:'linear-gradient(180deg, #020810 0%, #061428 20%, #0d2b52 50%, #1a4a8a 75%, #2e6fbb 100%)',
      }} />
      {/* Subtle stars */}
      {[...Array(20)].map((_, i) => (
        <div key={i} style={{
          position:'absolute',
          left: `${(i * 37 + 5) % 95}%`,
          top: `${(i * 23 + 2) % 50}%`,
          width: i % 3 === 0 ? 2 : 1, height: i % 3 === 0 ? 2 : 1,
          borderRadius:'50%',
          background:'rgba(255,255,255,0.5)',
        }} />
      ))}
      {/* Horizon glow */}
      <div style={{
        position:'absolute', bottom: 0, left: 0, right: 0,
        height: 200,
        background:'radial-gradient(ellipse 80% 100% at 50% 100%, rgba(46,111,187,0.3) 0%, transparent 70%)',
      }} />

      {/* Logo */}
      <div style={{
        position:'absolute', top:'28%', left:'50%',
        transform:`translate(-50%, -50%) scale(${logoScale})`,
        opacity: logoOp,
      }}>
        <PPLogo scale={1.4} />
      </div>

      {/* Tagline below logo */}
      <div style={{
        position:'absolute', top:'42%', left:'50%',
        transform:'translateX(-50%)',
        opacity: tagOp,
        fontFamily: monoFont, fontSize: 11, color:'rgba(255,255,255,0.4)',
        letterSpacing: 5, textTransform:'uppercase',
        whiteSpace:'nowrap',
      }}>
        Mobile Intelligence On Demand
      </div>

      {/* Title */}
      <div style={{
        position:'absolute', top:'55%', left:'50%',
        transform:`translate(-50%, calc(-50% + ${titleY}px))`,
        opacity: titleOp, textAlign:'center',
      }}>
        <div style={{ fontFamily: serifFont, fontStyle:'italic', fontSize: 60, color:'#fff', lineHeight: 1 }}>
          Pied Piper
        </div>
        <div style={{ fontFamily: monoFont, fontSize: 16, color:'#00ff41', letterSpacing: 6, textTransform:'uppercase', marginTop: 8 }}>
          Fully Autonomous
        </div>
      </div>

      {/* Bottom subtitle */}
      <div style={{
        position:'absolute', bottom: 55, left:'50%',
        transform:'translateX(-50%)',
        opacity: subOp,
        fontFamily: serifFont, fontStyle:'italic', fontSize: 18,
        color:'rgba(255,255,255,0.4)', whiteSpace:'nowrap',
      }}>
        The future is already here.
      </div>
    </div>
  );
};

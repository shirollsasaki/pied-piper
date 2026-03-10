import { useCurrentFrame, interpolate } from 'remotion';
import { serifFont } from '../fonts.jsx';

// Scene 1 — Black. "Part II" fades in. Elegant, silent.
// 0–90f (3s)
export const S1Intro = ({ from }) => {
  const f = useCurrentFrame() - from;

  const op = interpolate(f, [0, 20, 70, 90], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const y  = interpolate(f, [0, 20], [10, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ width:'100%', height:'100%', background:'#000', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div style={{ opacity: op, transform: `translateY(${y}px)`, textAlign:'center', fontFamily: serifFont }}>
        <div style={{ color:'rgba(255,255,255,0.4)', fontSize:13, letterSpacing:8, fontStyle:'normal', textTransform:'uppercase', marginBottom:6 }}>
          Pied Piper
        </div>
        <div style={{ color:'#fff', fontSize:88, fontStyle:'italic', fontWeight:400, lineHeight:1 }}>
          Part II
        </div>
      </div>
    </div>
  );
};

import { useCurrentFrame, AbsoluteFill } from 'remotion';
import { fontStyle } from './fonts.jsx';
import { S1Intro }        from './scenes/S1Intro.jsx';
import { S2Terminal }     from './scenes/S2Terminal.jsx';
import { S3EmailInbox }   from './scenes/S3EmailInbox.jsx';
import { S4Calendar }     from './scenes/S4Calendar.jsx';
import { S5CodeDeploy }   from './scenes/S5CodeDeploy.jsx';
import { S6NoPrompts }    from './scenes/S6NoPrompts.jsx';
import { S7TaskStream }   from './scenes/S7TaskStream.jsx';
import { S8ProductReveal } from './scenes/S8ProductReveal.jsx';
import { S9LogoReveal }   from './scenes/S9LogoReveal.jsx';

/**
 * Scene timeline (30fps):
 *   0 –  90 : S1  Part II intro              (3s)
 *  90 – 240 : S2  Terminal — while you slept  (5s)
 * 240 – 390 : S3  Email inbox clearing        (5s)
 * 390 – 540 : S4  Calendar auto-populating    (5s)
 * 540 – 690 : S5  Code deploy split           (5s)
 * 690 – 810 : S6  No prompts, no clicks       (4s)
 * 810 – 960 : S7  Task stream                 (5s)
 * 960 –1140 : S8  Product reveal / "better"   (6s)
 *1140 –1350 : S9  Logo reveal end card        (7s)
 * Total: 1350 frames = 45s
 */

const SCENES = [
  { from:    0, dur:  90, Component: S1Intro },
  { from:   90, dur: 150, Component: S2Terminal },
  { from:  240, dur: 150, Component: S3EmailInbox },
  { from:  390, dur: 150, Component: S4Calendar },
  { from:  540, dur: 150, Component: S5CodeDeploy },
  { from:  690, dur: 120, Component: S6NoPrompts },
  { from:  810, dur: 150, Component: S7TaskStream },
  { from:  960, dur: 180, Component: S8ProductReveal },
  { from: 1140, dur: 210, Component: S9LogoReveal },
];

export const PiedPiper = () => {
  const frame = useCurrentFrame();

  const activeScenes = SCENES.filter(({ from, dur }) => frame >= from && frame < from + dur);

  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <style>{fontStyle}</style>
      {activeScenes.map(({ from, Component }) => (
        <AbsoluteFill key={from}>
          <Component from={from} />
        </AbsoluteFill>
      ))}
    </AbsoluteFill>
  );
};

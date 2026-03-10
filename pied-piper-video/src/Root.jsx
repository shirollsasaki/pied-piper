import { Composition } from 'remotion';
import { PiedPiper } from './PiedPiper.jsx';

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="PiedPiper"
        component={PiedPiper}
        durationInFrames={1350}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{}}
      />
    </>
  );
};

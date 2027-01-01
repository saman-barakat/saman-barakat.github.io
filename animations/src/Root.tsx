import { Composition } from 'remotion';
import { ApiGateway, FutureRag, IdlGen, IdlPlayground, IdlReasoner, IdlToolSuite } from './scenes';

/** IDs match the SVG names in public/images/projects and the MP4 names in public/animations. */
const scenes = {
  'idl-tool-suite': IdlToolSuite,
  'future-rag': FutureRag,
  idlgen: IdlGen,
  idlplayground: IdlPlayground,
  idlreasoner: IdlReasoner,
  'api-gateway': ApiGateway,
};

export const Root = () => (
  <>
    {Object.entries(scenes).map(([id, component]) => (
      // Under five seconds, so the site needs no pause button (WCAG 2.2.2).
      <Composition key={id} id={id} component={component} width={1280} height={720} fps={30} durationInFrames={144} />
    ))}
  </>
);

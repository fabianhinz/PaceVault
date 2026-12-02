import { beforeEach, describe, expect, it } from 'vite-plus/test';
import { fireEvent, waitFor } from '@testing-library/react';
import { useState, type FC } from 'react';
import { useLocation } from 'react-router-dom';
import { useMapScene } from '@/components/mapBackground/hooks/useMapScene.ts';
import { useMapTracks } from '@/components/mapBackground/hooks/useMapTracks.ts';
import { useTrackLayers } from '@/components/mapBackground/hooks/useTrackLayers.ts';
import type { MapSceneKind } from '@/components/mapBackground/mapScene.ts';
import type { DeckEventHandlers } from '@/components/mapBackground/hooks/types.ts';
import { SessionItem } from '@/components/sessions/SessionItem.tsx';
import { INITIAL_MAP_FOCUS_STORE_STATE, useMapFocusStore } from '@/store/mapFocus.ts';
import { useSessionsStore } from '@/store/sessions.ts';
import { useSessionReprocessingStore } from '@/store/sessionReprocessing.ts';
import { renderWithProviders } from '@testUtils/render.ts';
import { createMatchMedia, DESKTOP_MIN_WIDTH } from '@testUtils/matchMedia.ts';
import { createMockTrainingSession } from '@pacevault/testing/sessions.ts';
import { createMockSessionGPS } from '@pacevault/testing/gps.ts';

interface MapFrame {
  path: string;
  scene: MapSceneKind;
  tracksDrawn: boolean;
  hovered: boolean;
}

const NO_HANDLERS: DeckEventHandlers = {};
const session = createMockTrainingSession({ id: 's1', name: 'Morning ride' });
const gpsData = [createMockSessionGPS({ sessionId: 's1' })];

let frames: MapFrame[] = [];

const MapProbe: FC = () => {
  const path = useLocation().pathname;
  const scene = useMapScene();
  const tracks = useMapTracks(gpsData);
  const layers = useTrackLayers({ tracks, eventHandlers: NO_HANDLERS });
  const hovered = useMapFocusStore((s) => s.mapHover?.sceneKey === scene.key);
  frames.push({ path, scene: scene.kind, tracksDrawn: layers !== null, hovered });
  return null;
};

const PickPopupCard: FC = () => {
  const open = useState(true);
  if (!open[0]) return null;
  return <SessionItem session={session} onNavigate={() => open[1](false)} />;
};

const framesSinceHover = (): MapFrame[] => {
  const first = frames.findIndex((frame) => frame.hovered);
  return frames.slice(first);
};

const overviewWithoutHover = (frame: MapFrame): boolean => frame.tracksDrawn && !frame.hovered;

describe('map scene click-through', () => {
  beforeEach(() => {
    frames = [];
    window.matchMedia = createMatchMedia(DESKTOP_MIN_WIDTH, { pointerFine: true });
    useMapFocusStore.setState(INITIAL_MAP_FOCUS_STORE_STATE);
    useSessionReprocessingStore.setState({ phase: 'done' });
    useSessionsStore.setState({ sessions: [session] });
  });

  it('S2: a pick popup card opens the session without all tracks flashing in', async () => {
    const view = renderWithProviders(
      <>
        <PickPopupCard />
        <MapProbe />
      </>,
    );
    const card = view.getByTestId('session-item');

    fireEvent.pointerEnter(card);
    fireEvent.click(card);

    await waitFor(() => expect(frames.at(-1)?.scene).toBe('session'));
    expect(framesSinceHover().filter(overviewWithoutHover)).toEqual([]);
    expect(view.queryByTestId('session-item')).not.toBeInTheDocument();
    expect(useMapFocusStore.getState().mapHover).toBeNull();
  });
});

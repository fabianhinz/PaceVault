# Interfaces · remove-segments

Generated 2026-12-02 by `vp run workbench:deps -- remove-segments` from the TypeScript files changed since the base (as `files.json`): 52 planned, 0 not planned. The checker's types; compare with tech.md `## Interfaces`, the planned record.

```ts
// apps/web/e2e/helpers/seed.ts
export const seedOnboardingComplete: (page: Page) => Promise<void>;
export const seedIntervalsConnected: (page: Page, options?: {
  importedActivityIds?: string[];
  intervalsSessionDates?: number[];
}) => Promise<void>;
export const seedWithSessions: (page: Page, sessions: SeedSession[]) => Promise<string[]>;
export const seedTrips: (page: Page, trips: {
  name: string;
  description?: string;
  sessionIds: string[];
}[]) => Promise<void>;
export const seedCoachWithThresholdPace: (page: Page, thresholdPace: number, sessions: SeedCoachSession[]) => Promise<void>;
export const FIXTURES_DIR: any;
export const CYCLING_FIT: any;
export const RUNNING_FIT: any;
export const CYCLING_ONLY_ZIP: any;
export const ACTIVITIES_ZIP: any;
```

```ts
// apps/web/src/components/charts/SeriesRail.tsx
export const SeriesRail: FC<SeriesRailProps>;
```

```ts
// apps/web/src/components/dashboard/DashboardZoomReset.tsx
export const DashboardZoomReset: FC;
```

```ts
// apps/web/src/components/dashboard/index.tsx
export const Dashboard: FC;
```

```ts
// apps/web/src/components/layout/DockTabs.tsx
export const DockTabs: FC<DockTabsProps>;
```

```ts
// apps/web/src/components/mapBackground/DeckGLOverlay.tsx
export const DeckGLOverlay: FC<DeckGLOverlayProps>;
```

```ts
// apps/web/src/components/mapBackground/hooks/useLapLayers.ts
export const useLapLayers: ({ terrain, detailPath, }: { terrain: boolean; detailPath: DetailPath | null; }) => LapLayers;
```

```ts
// apps/web/src/components/mapBackground/hooks/useMapCameraEffect.ts
export const useMapCameraEffect: ({ gpsData, tracks, lapPath, sessionPath, mapLoaded, }: {
  gpsData: SessionGPS[] | null;
  tracks: MapTrack[];
  lapPath: DetailPath | null;
  sessionPath: DetailPath | null;
  mapLoaded: boolean;
}) => void;
```

```ts
// apps/web/src/components/mapBackground/hooks/useMapCameraInputs.ts
export const useMapCameraInputs: ({ gpsData, tracks, }: { gpsData: SessionGPS[] | null; tracks: MapTrack[]; }) => MapCameraInputs;
```

```ts
// apps/web/src/components/mapBackground/hooks/useMapCameraTarget.ts
export const useMapCameraTarget: () => MapCameraTarget;
```

```ts
// apps/web/src/components/mapBackground/hooks/useMapScene.ts
export const useMapScene: () => MapScene;
```

```ts
// apps/web/src/components/mapBackground/hooks/useMapTracks.ts
export const useMapTracks: (gpsData: SessionGPS[] | null) => MapTrack[];
```

```ts
// apps/web/src/components/mapBackground/hooks/useTerrainLapStateEffect.ts
export const useTerrainLapStateEffect: ({ sourceId, detailPath, runs, }: {
  sourceId: string;
  detailPath: DetailPath | null;
  runs: TerrainLineRun[];
}) => void;
```

```ts
// apps/web/src/components/mapBackground/hooks/useTrackLayers.ts
export const useTrackLayers: ({ tracks, eventHandlers, }: {
  tracks: MapTrack[];
  eventHandlers: DeckEventHandlers;
}) => LayersList | null;
```

```ts
// apps/web/src/components/mapBackground/mapCamera.ts
export type MapCameraTarget =
  | { kind: 'overview' }
  | { kind: 'session'; sessionId: string; lapIndex: number | null; view: MapView }
  | { kind: 'trip'; tripKey: string }
  | { kind: 'studioTab' }
  | { kind: 'studioRoute'; routeId: string };
export type MapCameraFit =
  | 'overview'
  | 'session'
  | 'lap'
  | 'lapClose'
  | 'tilt'
  | 'flatten'
  | 'trip'
  | 'studio';
export interface MapCameraObservation {
  target: MapCameraTarget;
  visibleKey: string;
  visibleCount: number;
  filter: unknown;
  lapCloseCount: number;
  refitRequest: number;
  studioHasBounds: boolean;
  sessionDataBlocked: boolean;
  progressOverlayOpen: boolean;
}
export interface MapCameraState {
  target: MapCameraTarget | null;
  pending: MapCameraFit | null;
  initialDone: boolean;
  visibleKey: string;
  filter: unknown;
  lapCloseCount: number;
  refitRequest: number;
}
export const initialMapCameraState: MapCameraState;
export const nextMapCamera: ({ state, obs, }: { state: MapCameraState; obs: MapCameraObservation; }) => MapCameraState;
export const isMapCameraFitBlocked: ({ fit, obs, }: { fit: MapCameraFit; obs: MapCameraObservation; }) => boolean;
export const settleMapCameraFit: (state: MapCameraState) => MapCameraState;
export const sessionMinZoom: ({ fitZoom, currentZoom, }: { fitZoom: number; currentZoom: number; }) => number;
```

```ts
// apps/web/src/components/mapBackground/mapScene.ts
export type MapScene =
  | { kind: 'overview'; key: string }
  | { kind: 'trip'; key: string; sessionIds: string[] }
  | { kind: 'session'; key: string; sessionId: string }
  | { kind: 'studioTab'; key: string }
  | { kind: 'studioRoute'; key: string; routeId: string };
export type MapSceneKind = MapScene['kind'];
export const mapSceneOf: (route: MapSceneRoute) => MapScene;
export const sceneSessionId: (scene: MapScene) => string | null;
export const sceneStudioRouteId: (scene: MapScene) => string | null;
export const sceneTripSessionIds: (scene: MapScene) => string[];
export const sceneHoveredId: ({ hover, sceneKey, kind, }: {
  hover: MapHover | null;
  sceneKey: string;
  kind: MapHoverKind;
}) => string | null;
```

```ts
// apps/web/src/components/mapBackground/trackColors.ts
export const rgbChannels: (color: string) => RgbColor;
export interface LapDim {
  brightness: number;
  opacity: number;
}
export const TRACK_WIDTH: {
  readonly dashboardTrackMetres: 8;
  readonly dashboardHoveredTrackMetres: 12;
  readonly onboardingPreviewTrackMetres: 8;
  readonly studioRouteMetres: 8;
  readonly studioHighlightedRouteMetres: 12;
  readonly openedSessionTrackMetres: 12;
  readonly selectedLapMetres: 12;
  readonly selectedLapMinimumPixels: 5;
  readonly selectedLapOutlineMetres: 19.2;
  readonly selectedLapOutlineMinimumPixels: 9;
  readonly hoveredLapPixels: 3;
  readonly terrainTrackMinimumPixels: 3;
  readonly terrainHoverLinePixels: 3;
  readonly trackMinimumPixels: 1;
};
export const trackModifiers: { alpha: { default: number; highlighted: number; }; };
export const TRACK_STYLE_BY_MAP_THEME: Record<MapTheme, TrackStyle>;
export const TRACK_COLOR_BY_SPORT: Record<Sport, RgbColor>;
export const ALPHA_BY_TRACK_INTENSITY: Record<TrackIntensity, number>;
export const TRACK_BLEND: TrackBlend;
export const TRACK_BLEND_PARAMETERS: {
  readonly blendColorSrcFactor: "src-alpha";
  readonly blendColorDstFactor: "one";
  readonly blendColorOperation: "add";
  readonly blendAlphaSrcFactor: "one";
  readonly blendAlphaDstFactor: "one";
  readonly blendAlphaOperation: "add";
} | {
  readonly blendColorSrcFactor: "src-alpha";
  readonly blendColorDstFactor: "one-minus-src-alpha";
  readonly blendColorOperation: "add";
  readonly blendAlphaSrcFactor: "one";
  readonly blendAlphaDstFactor: "one-minus-src-alpha";
  readonly blendAlphaOperation: "add";
};
export const LAP_DIM: LapDim;
export const HOVER_MARKER_RADIUS_PX: 12;
export const HOVER_MARKER_RING_WIDTH_PX: 4;
export const HOVER_MARKER_RING_COLOR: RgbaColor;
export const HOVER_MARKER_FILL_COLOR: RgbaColor;
export const studioRouteModifiers: { alpha: { default: number; hidden: number; }; };
export const geoAccuracyFill: RgbaColor;
export const geoAccuracyLine: RgbaColor;
export const geoDotFill: [number, number, number, number];
export const geoDotLine: RgbaColor;
export const LAP_CASING_COLOR: RgbaColor;
export const LAP_HOVER_COLOR: RgbaColor;
export const PICK_CIRCLE_FILL: RgbaColor;
export const PICK_CIRCLE_LINE: RgbaColor;
export const HIGHLIGHT_TRANSITIONS: { getWidth: number; getColor: number; };
```

```ts
// apps/web/src/components/sessions/charts/SessionChartsExplorer.tsx
export const SessionChartsExplorer: FC<SessionChartsExplorerProps>;
```

```ts
// apps/web/src/components/sessions/charts/railRange.ts
export interface RangeStats {
  avgHr: number | undefined;
  maxHr: number | undefined;
  avgPower: number | undefined;
  normalizedPower: number | undefined;
  avgSpeed: number | undefined;
  maxSpeed: number | undefined;
  avgCadence: number | undefined;
  maxCadence: number | undefined;
  elevationGain: number | undefined;
  elevationLoss: number | undefined;
  maxGrade: number | undefined;
  minGrade: number | undefined;
  avgGrade: number | undefined;
  avgPaceSecPerKm: number | undefined;
  bestPaceSecPerKm: number | undefined;
  gapSecPerKm: number | undefined;
  vam: number | undefined;
}
export const activeRailRange: ({ zoomRange, selectedLap, }: {
  zoomRange: RailRange | null;
  selectedLap: LapBand | undefined;
}) => RailRange | null;
export const computeRangeStats: ({ records, range, terrain, }: {
  records: SessionRecord[];
  range: RailRange;
  terrain: SessionTerrain;
}) => RangeStats;
```

```ts
// apps/web/src/components/sessions/session/DeleteSessionDialog.tsx
export const DeleteSessionDialog: FC<DeleteSessionDialogProps>;
```

```ts
// apps/web/src/components/sessions/session/SessionActionsMenu.tsx
export const SessionActionsMenu: FC<SessionActionsMenuProps>;
```

```ts
// apps/web/src/components/sessions/session/SessionSummaryCard.tsx
export const SessionSummaryCard: FC<SessionSummaryCardProps>;
```

```ts
// apps/web/src/components/settings/deleteAllData.ts
export const clearAllAppState: (queryClient: QueryClient) => void;
```

```ts
// apps/web/src/lib/analysis/laps.ts
export interface LapAnalysis {
  lapIndex: number;
  paceSecPerKm: number | undefined;
  distance: number | undefined;
  movingTime: number;
  intensity: string;
  interval: boolean;
  partial: boolean;
}
export const analyzeLaps: (laps: SessionLap[]) => LapAnalysis[];
export const detectIntervals: (laps: SessionLap[]) => IntervalPair[];
export interface RecordSpan {
  startRecord: number;
  endRecord: number;
}
export interface LapSpan extends RecordSpan {
  lapIndex: number;
}
export interface LapBand {
  lapIndex: number;
  from: number;
  to: number;
}
export const deviceLapSpans: ({ records, laps, }: { records: SessionRecord[]; laps: SessionLap[]; }) => LapSpan[];
export const lapBands: ({ records, spans, }: { records: SessionRecord[]; spans: LapSpan[]; }) => LapBand[];
export const lapIndexAtRecord: ({ spans, recordIndex, }: { spans: LapSpan[]; recordIndex: number; }) => number | undefined;
export const lapIndexAtTime: ({ bands, minutes, }: { bands: LapBand[]; minutes: number; }) => number | undefined;
export const bandsOnRows: ({ bands, xs }: { bands: LapBand[]; xs: number[]; }) => LapBand[];
export const recordedDistance: (records: SessionRecord[]) => number;
export const splitDistanceRange: ({ sport, sessionMetres, }: { sport: Sport; sessionMetres: number; }) => SplitDistanceRange;
export const computeDynamicLaps: ({ records, splitDistanceMetres, }: {
  records: SessionRecord[];
  splitDistanceMetres: number;
}) => DynamicLapResult;
export const effortWorkAverage: ({ blocks, signal, }: { blocks: EffortBlock[]; signal: EffortSignal; }) => number | undefined;
export const buildEffortLapSet: ({ records, sport, thresholds, }: {
  records: SessionRecord[];
  sport: Sport;
  thresholds: ResolvedThresholds | undefined;
}) => EffortLapResult;
export const effortWorkSet: (set: LapSet) => LapSet;
export const effortWorkCount: (set: LapSet) => number;
export const effortPattern: (set: LapSet) => { count: number; movingTime: number; } | undefined;
export const LAP_SOURCES: readonly ["off", "device", "splits", "efforts"];
export type LapSource = (typeof LAP_SOURCES)[number];
export const effectiveSplitDistance: ({ splitDistance, sport, sessionMetres, }: {
  splitDistance: number | null;
  sport: Sport;
  sessionMetres: number;
}) => number;
export interface LapSetEfforts {
  signal: EffortSignal;
  limitedBy: EffortLimiter | undefined;
  /** see `effortWorkAverage` */
  workAverage: number | undefined;
}
export interface LapSet {
  analysis: LapAnalysis[];
  spans: LapSpan[];
  bands: LapBand[];
  hrRecoveries: number[];
  efforts?: LapSetEfforts;
}
export const buildDeviceLapSet: ({ records, laps, }: { records: SessionRecord[]; laps: SessionLap[]; }) => LapSet | null;
export const buildLapSet: ({ records, laps, source, splitDistance, effortContext, }: {
  records: SessionRecord[];
  laps: SessionLap[];
  source: LapSource;
  splitDistance: number;
  effortContext: EffortContext;
}) => LapSet | null;
export const stepLap: ({ bands, lapIndex, direction, }: {
  bands: LapBand[];
  lapIndex: number;
  direction: -1 | 1;
}) => number | undefined;
export const MIN_SUMMARY_LAPS: 2;
export const summarizeLaps: (set: LapSet) => LapSummary;
```

```ts
// apps/web/src/lib/analysis/movingTime.ts
export const movingSeconds: (records: SessionRecord[]) => number[];
export const sessionMovingTime: (records: SessionRecord[]) => { movingS: number; elapsedS: number; } | undefined;
```

```ts
// apps/web/src/lib/debug/pvDebug.ts
export const registerPvDebug: () => void;
```

```ts
// apps/web/src/lib/format/formatters.ts
export type DateFormatMode =
  | 'date'
  | 'date-time'
  | 'short'
  | 'numeric-day'
  | 'numeric-month'
  | 'month-year'
  | 'hour-minute';
export const formatDate: (value: number | Date, mode?: DateFormatMode) => string;
export type DateRangeFormatMode =
  | 'day-month'
  | 'day-month-year'
  | 'month-year-short'
  | 'year'
  | 'day-month-without-year';
export const formatDateRange: (from: number | Date, to: number | Date, mode?: DateRangeFormatMode) => string;
export type NumberFormatMode =
  | 'integer'
  | 'integer-ungrouped'
  | 'one-decimal'
  | 'one-decimal-ungrouped'
  | 'fixed-one-decimal'
  | 'fixed-one-decimal-ungrouped'
  | 'fixed-two-decimals'
  | 'fixed-two-decimals-ungrouped'
  | 'signed-fixed-one-decimal'
  | 'percent';
export const formatNumber: (value: number, mode?: NumberFormatMode) => string;
export type UnitFormatMode =
  | 'celsius'
  | 'kilometer-per-hour'
  | 'kilometer-per-hour-fixed-one-decimal'
  | 'kilometer'
  | 'second'
  | 'minute';
export const formatUnit: (value: number, mode: UnitFormatMode) => string;
export const formatUnitRange: (from: number, to: number, mode: UnitFormatMode) => string;
export const formatMonthName: (date: Date, options: { locale: MonthNameLocale; width: MonthNameWidth; }) => string;
export const formatPlural: (count: number, forms: { one: () => string; other: () => string; }) => string;
export const formatBytes: (bytes: number) => string;
export const toDateString: (timestamp: number) => string;
export const formatDuration: (seconds: number) => string;
export const formatRaceTime: (seconds: number) => string;
export const formatTimeHMS: (seconds: number) => string;
export const formatDistance: (meters: number | undefined) => string;
export const toKm: (meters: number) => string;
export const formatPace: (secPerKm: number) => string;
export const formatPaceTick: (minPerKm: number) => string;
export const formatPaceInput: (seconds: number) => string;
export const parsePaceInput: (input: string) => number | undefined;
export const parseTimeHMS: (input: string) => number | undefined;
export const pbLabel: (pb: PersonalBest) => string;
export const formatPBValue: (pb: PersonalBest) => string;
export const formatSubSport: (subSport: string) => string;
```

```ts
// apps/web/src/lib/storage/db.ts
export interface EnduranceTrackerDB extends DBSchema {
  'session-records': {
    key: string;
    value: { sessionId: string } & EncodedRecords;
  };
  'session-laps': {
    key: string;
    value: { sessionId: string; laps: SessionLap[] };
  };
  'session-gps': {
    key: number;
    value: SessionGPS;
    indexes: { sessionId: string };
  };
  'session-weather': {
    key: string;
    value: SessionWeather;
  };
  'fit-files': {
    key: string;
    value: { sessionId: string; fileName: string; data: ArrayBuffer };
  };
  'studio-route-points': {
    key: string;
    value: { routeId: string; points: RoutePoint[] };
  };
  kv: {
    key: string;
    value: string;
  };
}
export const DB_NAME: "endurance-tracker";
export const DB_VERSION: 5;
export const getDB: () => Promise<IDBPDatabase<EnduranceTrackerDB>>;
export const resetDBInstance: () => void;
export const getSessionRecords: (sessionId: string) => Promise<SessionRecord[]>;
export const deleteSessionRecords: (sessionId: string) => Promise<void>;
export const clearAllRecords: () => Promise<void>;
export const saveStudioRoutePoints: ({ routeId, points, }: { routeId: string; points: RoutePoint[]; }) => Promise<void>;
export const getStudioRoutePoints: (routeId: string) => Promise<RoutePoint[]>;
export const deleteStudioRoutePoints: (routeId: string) => Promise<void>;
export const getSessionLaps: (sessionId: string) => Promise<SessionLap[]>;
export const deleteSessionLaps: (sessionId: string) => Promise<void>;
export const saveSessionGPS: (gps: SessionGPS) => Promise<void>;
export const getSessionGPS: (sessionId: string) => Promise<SessionGPS | undefined>;
export const getAllSessionGPS: () => Promise<SessionGPS[]>;
export const deleteSessionGPS: (sessionId: string) => Promise<void>;
export const bulkSaveSessionData: (entries: SessionDataEntry[], options?: {
  chunkSize?: number;
  onChunkDone?: (chunkIndex: number) => void;
  signal?: AbortSignal;
}) => Promise<void>;
export const bulkReplaceSessionData: (entries: Omit<SessionDataEntry, "fit">[]) => Promise<void>;
export const getFitFile: (sessionId: string) => Promise<{
  sessionId: string;
  fileName: string;
  data: ArrayBuffer;
} | undefined>;
export const deleteFitFile: (sessionId: string) => Promise<void>;
export const getFitFileSessionIds: () => Promise<string[]>;
export type IdbStoreName = StoreNames<EnduranceTrackerDB>;
export const measureStoreBytes: () => Promise<Partial<Record<IdbStoreName, number>>>;
export const idbStorage: StateStorage<unknown>;
export const getSessionWeather: (sessionId: string) => Promise<SessionWeather | undefined>;
export const saveSessionWeather: (weather: SessionWeather) => Promise<void>;
export const deleteSessionWeather: (sessionId: string) => Promise<void>;
```

```ts
// apps/web/src/lib/storage/storageBreakdown.ts
export const breakdownStorage: ({ storeBytes, totalBytes, }: {
  storeBytes: Partial<Record<IdbStoreName, number>>;
  totalBytes: number | undefined;
}) => Record<StorageCategory, number>;
```

```ts
// apps/web/src/main.tsx
// no exports
```

```ts
// apps/web/src/mutations/sessions/useDeleteSessionMutation.ts
export const useDeleteSessionMutation: () => UseMutationResult<void, Error, { sessionId: string; }>;
```

```ts
// apps/web/src/routing/AppRoutes.tsx
export const AppRoutes: FC;
```

```ts
// apps/web/src/routing/pageRegistry.ts
export const SUPPORTED_PAGES: {
  readonly dashboard: "dashboard";
  readonly sessions: "sessions";
  readonly sessionDetail: "sessionDetail";
  readonly tripDetail: "tripDetail";
  readonly studioDetail: "studioDetail";
  readonly labs: "labs";
  readonly settings: "settings";
};
export type SupportedPage = (typeof SUPPORTED_PAGES)[keyof typeof SUPPORTED_PAGES];
export type SessionsTab = 'log' | 'trips' | 'records';
export type StudioDetailTab = 'overview' | 'tools';
export type SettingsTab = 'general' | 'data';
export const PATTERN_BY_PAGE: {
  dashboard: string;
  sessions: string;
  sessionDetail: string;
  tripDetail: string;
  studioDetail: string;
  labs: string;
  settings: string;
};
export const URL_BY_PAGE: {
  dashboard: (_params: NoParams) => string;
  sessions: (params: { tab?: SessionsTab; }) => string;
  sessionDetail: (params: { sessionId: string; }) => string;
  tripDetail: (params: { tripId: string; }) => string;
  studioDetail: (params: { routeId: string; tab?: StudioDetailTab; }) => string;
  labs: (params: { tab?: LabsTab; }) => string;
  settings: (params: { tab?: SettingsTab; }) => string;
};
export type ResolvePageParams<P extends SupportedPage> = Parameters<(typeof URL_BY_PAGE)[P]>[0];
export type PageTarget = {
  [P in SupportedPage]: { page: P; params: ResolvePageParams<P> };
}[SupportedPage];
export const pageUrl: (target: PageTarget) => string;
```

```ts
// apps/web/src/routing/urlQuery.ts
export const SUPPORTED_QUERY: { readonly id: "id"; readonly tab: "tab"; };
export type SupportedQuery = (typeof SUPPORTED_QUERY)[keyof typeof SUPPORTED_QUERY];
```

```ts
// apps/web/src/store/mapFocus.ts
export type MapHoverTarget = { kind: 'session'; id: string } | { kind: 'studioRoute'; id: string };
export type MapHoverKind = MapHoverTarget['kind'];
export interface MapHover {
  target: MapHoverTarget;
  sceneKey: string;
}
export const INITIAL_MAP_FOCUS_STORE_STATE: Pick<MapFocusState, "mapHover" | "hoveredPoint" | "pickCircle" | "mapRefitRequest">;
export const useMapFocusStore: UseBoundStore<WithImmer<StoreApi<MapFocusState>>>;
```

```ts
// apps/web/src/types.ts
export type ThresholdKey = 'restHr' | 'maxHr' | 'thresholdHr' | 'ftp' | 'thresholdPace' | 'weight';
export interface UserProfile {
  id: string;
  gender: Gender;
  thresholds: {
    restHr: DatedValue<number>[];
    maxHr: DatedValue<number>[];
    ftp?: DatedValue<number>[];
    thresholdPace?: DatedValue<number>[];
    thresholdHr?: DatedValue<number>[];
  };
  weight?: DatedValue<number>[];
  birthYear?: number;
  showMetricHelp: boolean;
  createdAt: number;
}
export interface CoachingRecommendation {
  status: FormStatus;
  message: string;
  tsb: number;
  acwr: number;
  injuryRisk: InjuryRisk;
  dataMaturityDays: number;
}
export type WorkoutType =
  | 'rest'
  | 'recovery'
  | 'easy'
  | 'long-run'
  | 'tempo'
  | 'threshold-intervals'
  | 'vo2max-intervals';
export interface WorkoutStep {
  type: StepType;
  durationSec: number;
  zone: RunningZoneName;
  targetPaceMin: number;
  targetPaceMax: number;
  repeat?: number;
}
export interface PrescribedWorkout {
  id: string;
  date: string;
  dayLabel: string;
  type: WorkoutType;
  title: string;
  steps: WorkoutStep[];
  estimatedDurationSec: number;
  estimatedTss: number;
  rationale: string;
  isTaper: boolean;
}
export type PlanContext =
  | { mode: 'normal'; formStatus: FormStatus; tsb: number; acwr: number; dataMaturityDays: number }
  | { mode: 'taper'; raceDate: string; raceDistance: RaceDistance; daysToRace: number }
  | { mode: 'no-data' };
export interface WeeklyPlan {
  weekOf: string;
  workouts: PrescribedWorkout[];
  totalEstimatedTss: number;
  context: PlanContext;
}
export type StorageCategory = 'heatmap' | 'fitFiles' | 'weather' | 'appData';
export interface StorageBreakdown {
  total: number | null;
  categories: Record<StorageCategory, number> | null;
}
export interface PreviewPass {
  sport: Sport;
  /** [lng, lat] pairs. */
  path: [number, number][];
  /** Cumulative distance in metres at each point. */
  cumulative: number[];
  length: number;
  /** Delay in ms after the reveal before this pass starts drawing. */
  start: number;
  duration: number;
}
export interface PreviewPasses {
  passes: PreviewPass[];
  bounds: GPSBounds | null;
}
export interface WeatherSnapshot {
  time: number;
  lat: number;
  lng: number;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windGusts: number;
  windDirection: number;
  weatherCode: number;
}
export interface SessionWeather {
  sessionId: string;
  snapshots: WeatherSnapshot[];
  fetchedAt: number;
}
export interface IntervalsSyncSummary {
  available: number;
  pending: number;
  imported: number;
  duplicated: number;
  failed: number;
}
export interface QueryResults {
  onboardingPreviewRoutes: PreviewPasses;
  sessionWeather: SessionWeather | null;
  personalBests: PersonalBest[];
  intervalsKeyCheck: true;
  intervalsSync: IntervalsSyncSummary;
  studioRoutePoints: RoutePoint[];
  sessionRecords: SessionRecord[];
  sessionLaps: SessionLap[];
  sessionGps: SessionGPS | null;
  sessionGpsTracks: SessionGPS[];
  storageBreakdown: StorageBreakdown;
  outdatedSessionsReprocessing: number;
  trainingLoadRecompute: true;
}
export type StudioRouteColor = 'amber' | 'orange' | 'rose' | 'fuchsia' | 'violet' | 'emerald';
export type StudioMarkerType = 'track_modifier' | 'point_of_interest';
export interface StudioMarkerBase {
  id: string;
  distanceM: number;
}
export interface TrackModifierMarker extends StudioMarkerBase {
  type: 'track_modifier';
}
export interface PointOfInterestMarker extends StudioMarkerBase {
  type: 'point_of_interest';
  label: string;
  description?: string;
}
export type StudioMarker = TrackModifierMarker | PointOfInterestMarker;
export interface StudioRoute {
  id: string;
  name: string;
  sourceFileName: string;
  importedAt: number;
  color: StudioRouteColor;
  encodedPolylines: string[];
  bounds: GPSBounds;
  distance: number;
  elevation?: RouteElevationStats;
  markers: StudioMarker[];
}
```

```ts
// apps/web/tests/components/mapBackground/hooks/useMapHover.integration.spec.ts
// no exports
```

```ts
// apps/web/tests/components/mapBackground/hooks/useMapTracks.integration.spec.ts
// no exports
```

```ts
// apps/web/tests/components/mapBackground/mapScene.integration.spec.tsx
// no exports
```

```ts
// apps/web/tests/components/sessions/session/DeleteSessionDialog.spec.tsx
// no exports
```

```ts
// apps/web/tests/lib/analysis/movingTime.spec.ts
// no exports
```

```ts
// apps/web/tests/lib/format/formatters.spec.ts
// no exports
```

```ts
// apps/web/tests/lib/storage/db.integration.spec.ts
// no exports
```

```ts
// apps/web/tests/routing/pageRegistry.spec.ts
// no exports
```

```ts
// apps/web/tests/routing/useRouteMatch.spec.ts
// no exports
```

```ts
// apps/web/tests/store/mapFocus.spec.ts
// no exports
```

```ts
// packages/testing/src/series.ts
export const cyclingRecordSeries: ({ count, basePowerWatts, baseHrBpm, }: {
  count: number;
  basePowerWatts?: number;
  baseHrBpm?: number;
}) => SessionRecord[];
export const runningRecordSeries: ({ count, baseSpeedMetersPerSec, baseHrBpm, }: {
  count: number;
  baseSpeedMetersPerSec?: number;
  baseHrBpm?: number;
}) => SessionRecord[];
export const lapSeries: (count: number) => SessionLap[];
export const invalidRecordSeries: (kind: InvalidRecordKind) => SessionRecord[];
export const gpsRunningRecordSeries: (count: number) => SessionRecord[];
export const indoorRecordSeries: (count: number) => SessionRecord[];
export const sessionSeries: ({ count, startDate, baseTss, tssVariation, }: {
  count: number;
  startDate: number;
  baseTss: number;
  tssVariation: number;
}) => TrainingSession[];
```

```ts
// packages/ui/src/components/pvPlotStrip/PvPlotStripMarker.tsx
export const PvPlotStripMarker: FC<PvPlotStripMarkerProps>;
```

```ts
// packages/ui/src/components/pvPlotStrip/PvPlotStripTile.tsx
export const PvPlotStripTile: FC<PvPlotStripTileProps>;
```

```ts
// packages/ui/src/components/pvPlotStrip/types.ts
export type PlotStripTone = 'neutral' | 'highlight';
export interface PlotStripPosition {
  ratio: number;
  clamped: boolean;
}
```

```ts
// packages/ui/src/lib/tokens.ts
export type TokenColor =
  | (typeof BASE_TOKENS)[TokenName]
  | (typeof DARK_TOKENS)[TokenName]
  | (typeof LIGHT_TOKENS)[TokenName];
export type ThemeName = 'base' | 'dark' | 'light';
export const TOKENS_BY_THEME: Record<ThemeName, Record<"surfaceBase" | "surfaceSunken" | "surface" | "surfaceElevated" | "surfaceOverlay" | "border" | "borderStrong" | "textPrimary" | "textSecondary" | "textTertiary" | "textQuaternary" | "accent" | "accentHover" | "accentStrong" | "accentPressed" | "statusSuccess" | "statusSuccessStrong" | "statusWarning" | "statusWarningStrong" | "statusWarningMuted" | "statusDanger" | "statusDangerStrong" | "statusInfo" | "statusNeutral" | "bannerWarning" | "bannerWarningText" | "bannerWarningIcon" | "highlight" | "bannerSuccess" | "bannerSuccessText" | "bannerSuccessIcon" | "bannerInfoText" | "bannerErrorText" | "tileSelectedText" | "tileSelectedMuted" | "sportRunning" | "sportCycling" | "sportRunningDeep" | "sportCyclingDeep" | "mapShadow" | "mapHighlight" | "mapHillshadeHighlight" | "mapDotStroke" | "mapMarker" | "mapPickArea" | "mapGeoAccuracy" | "mapSky" | "mapSkyHorizon" | "mapFog" | "chartFitness" | "chartFatigue" | "chartForm" | "chartHr" | "chartPower" | "chartSpeed" | "chartGrade" | "chartCadence" | "chartElevation" | "chartClimb" | "chartPace" | "chartGap" | "chartHighlight" | "precipRain" | "precipFreezing" | "precipSnow" | "precipThunderstorm" | "windTail" | "windCross" | "windHead" | "routeFuchsia" | "routeEmerald" | "routeAmber" | "routeViolet" | "routeOrange" | "routeRose" | "zoneSlate" | "zoneBlue" | "zoneEmerald" | "zoneAmber" | "zoneOrange" | "zoneRed" | "zoneCrimson" | "zoneUnknown" | "guideBaseline" | "guideHover" | "guideToday" | "typeFeature" | "typeBug" | "typeChore" | "onAccent" | "lapStripSelected" | "lapStripHovered" | "lapStripActive" | "lapStripAlternate" | "lapStripInactive" | "lapBandHover" | "lapSwatchActive" | "lapSwatchAlternate" | "lapSwatchSteady" | "lapSwatchEasy" | "lapSwatchPartial" | "lapSwatchRest" | "lapBaseline" | "lapPlaceholder" | "lapAvatar", TokenColor>>;
export const activeTheme: ThemeName;
export const tokens: Record<"surfaceBase" | "surfaceSunken" | "surface" | "surfaceElevated" | "surfaceOverlay" | "border" | "borderStrong" | "textPrimary" | "textSecondary" | "textTertiary" | "textQuaternary" | "accent" | "accentHover" | "accentStrong" | "accentPressed" | "statusSuccess" | "statusSuccessStrong" | "statusWarning" | "statusWarningStrong" | "statusWarningMuted" | "statusDanger" | "statusDangerStrong" | "statusInfo" | "statusNeutral" | "bannerWarning" | "bannerWarningText" | "bannerWarningIcon" | "highlight" | "bannerSuccess" | "bannerSuccessText" | "bannerSuccessIcon" | "bannerInfoText" | "bannerErrorText" | "tileSelectedText" | "tileSelectedMuted" | "sportRunning" | "sportCycling" | "sportRunningDeep" | "sportCyclingDeep" | "mapShadow" | "mapHighlight" | "mapHillshadeHighlight" | "mapDotStroke" | "mapMarker" | "mapPickArea" | "mapGeoAccuracy" | "mapSky" | "mapSkyHorizon" | "mapFog" | "chartFitness" | "chartFatigue" | "chartForm" | "chartHr" | "chartPower" | "chartSpeed" | "chartGrade" | "chartCadence" | "chartElevation" | "chartClimb" | "chartPace" | "chartGap" | "chartHighlight" | "precipRain" | "precipFreezing" | "precipSnow" | "precipThunderstorm" | "windTail" | "windCross" | "windHead" | "routeFuchsia" | "routeEmerald" | "routeAmber" | "routeViolet" | "routeOrange" | "routeRose" | "zoneSlate" | "zoneBlue" | "zoneEmerald" | "zoneAmber" | "zoneOrange" | "zoneRed" | "zoneCrimson" | "zoneUnknown" | "guideBaseline" | "guideHover" | "guideToday" | "typeFeature" | "typeBug" | "typeChore" | "onAccent" | "lapStripSelected" | "lapStripHovered" | "lapStripActive" | "lapStripAlternate" | "lapStripInactive" | "lapBandHover" | "lapSwatchActive" | "lapSwatchAlternate" | "lapSwatchSteady" | "lapSwatchEasy" | "lapSwatchPartial" | "lapSwatchRest" | "lapBaseline" | "lapPlaceholder" | "lapAvatar", TokenColor>;
export const fontSizes: { readonly '2xs': 11; readonly '3xs': 9; };
```

```ts
// packages/ui/tests/components/pvPlotStrip/PvPlotStripTile.spec.ts
// no exports
```

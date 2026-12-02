import { describe, expect, it } from 'vite-plus/test';
import { useRouteMatch } from '@/routing/useRouteMatch.ts';
import { renderHookWithProviders } from '@testUtils/render.ts';

describe(useRouteMatch.name, () => {
  it('decodes an encoded id so a detail page finds its entity', () => {
    const hook = renderHookWithProviders(() => useRouteMatch('sessionDetail'), {
      initialPath: '/sessions/lead%3A0-1000',
    });

    expect(hook.result.current).toEqual({ id: 'lead:0-1000' });
  });
});

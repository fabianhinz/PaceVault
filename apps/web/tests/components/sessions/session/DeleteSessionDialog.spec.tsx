import { beforeEach, describe, expect, it, vi } from 'vite-plus/test';
import { fireEvent, waitFor } from '@testing-library/react';
import { mock, type MockProxy } from 'vitest-mock-extended';
import type { UseMutationResult } from '@tanstack/react-query';
import { DeleteSessionDialog } from '@/components/sessions/session/DeleteSessionDialog.tsx';
import { useDeleteSessionMutation } from '@/mutations/sessions/useDeleteSessionMutation.ts';
import { renderWithProviders } from '@testUtils/render.ts';
import { createMatchMedia } from '@testUtils/matchMedia.ts';
import { createMockTrainingSession } from '@pacevault/testing/sessions.ts';

vi.mock('@/mutations/sessions/useDeleteSessionMutation.ts', () => ({
  useDeleteSessionMutation: vi.fn(),
}));

class ResizeObserverStub {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

type DeleteSessionMutation = UseMutationResult<void, Error, { sessionId: string }>;

const session = createMockTrainingSession({ id: 's1' });

const renderDialog = () =>
  renderWithProviders(<DeleteSessionDialog session={session} open onOpenChange={vi.fn()} />);

describe(DeleteSessionDialog.name, () => {
  let deleteSession: MockProxy<DeleteSessionMutation>;

  beforeEach(() => {
    window.matchMedia = createMatchMedia(1440);
    vi.stubGlobal('ResizeObserver', ResizeObserverStub);
    deleteSession = mock<DeleteSessionMutation>();
    deleteSession.mutateAsync.mockResolvedValue(undefined);
    vi.mocked(useDeleteSessionMutation).mockReturnValue(deleteSession);
  });

  it('names the session by the title the session list shows', () => {
    const view = renderWithProviders(
      <DeleteSessionDialog
        session={createMockTrainingSession({ id: 's1', name: 'Evening Loop' })}
        open
        onOpenChange={vi.fn()}
      />,
    );

    expect(
      view.getByText(/^Delete "Evening Loop" from .+\? This action cannot be undone\.$/),
    ).toBeInTheDocument();
  });

  it('names an unnamed session by its sport label, never the raw sport key', () => {
    const view = renderWithProviders(
      <DeleteSessionDialog
        session={createMockTrainingSession({ id: 's1', sport: 'cycling' })}
        open
        onOpenChange={vi.fn()}
      />,
    );

    expect(view.getByText(/^Delete ".+ Ride" from /)).toBeInTheDocument();
    expect(view.queryByText(/cycling/)).not.toBeInTheDocument();
  });

  it('Delete calls the mutation with the session id', async () => {
    const view = renderDialog();

    fireEvent.click(view.getByRole('button', { name: 'Delete' }));

    await waitFor(() =>
      expect(deleteSession.mutateAsync).toHaveBeenCalledWith({ sessionId: 's1' }),
    );
  });
});

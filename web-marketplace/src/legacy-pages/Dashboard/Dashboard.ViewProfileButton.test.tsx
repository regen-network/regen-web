import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from 'web-marketplace/test/test-utils';

import { ViewProfileButton } from './Dashboard.ViewProfileButton';

vi.mock('lib/wallet/wallet', () => ({ useWallet: () => ({}) }));

describe('ViewProfileButton', () => {
  const id = 'a5a6d5f1-bf45-40ab-81ba-9cb6aa08770d';
  const walletAddress = 'regen18hj7m3skrsrr8lfvwqh66r7zruzdvp6ylwxrx4';

  it.each([
    { addr: 'user@example.com', identifier: id },
    { addr: walletAddress, identifier: walletAddress },
  ])('opens the public profile for $addr', ({ addr, identifier }) => {
    render(
      <MemoryRouter initialEntries={['/dashboard/profile']}>
        <Routes>
          <Route
            path="/dashboard/profile"
            element={
              <ViewProfileButton
                activeAccount={{ addr, id }}
                section="profile"
                setIsWarningModalOpen={vi.fn()}
              />
            }
          />
          <Route
            path={`/profiles/${identifier}/portfolio`}
            element={<div>Public profile</div>}
          />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'View Public Profile' }),
    );

    expect(screen.getByText('Public profile')).toBeInTheDocument();
  });
});

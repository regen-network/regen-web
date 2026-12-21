import { ReactElement } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { render as rtlRender, screen } from 'web-components/test/test-utils';

import { CreditClassCardItem } from '../components/cards/CreditClassCard/CreditClassCard.Item';
import { LinkWrapper } from '../components/molecules/RoundLogoItemsList/RoundLogoItemsList.LinkWrapper';
import { ProfileHeaderInfos } from '../components/organisms/ProfileHeader/ProfileHeader.Infos';
import UserAvatar from '../components/user/UserAvatar';
import UserInfo from '../components/user/UserInfo';
import regenTheme from '../theme/muiTheme';

const render = (ui: ReactElement) =>
  rtlRender(<ThemeProvider theme={regenTheme}>{ui}</ThemeProvider>);

// Components that render links users write: profile website and social links,
// and schema:url in project or credit class metadata. None may render a
// javascript: (or other non-http) href.

const UNSAFE_HREFS = [
  'javascript:alert(document.domain)',
  ' JavaScript:alert(1)',
  'java\tscript:alert(1)',
  'data:text/html,<script>alert(1)</script>',
  '//evil.example',
];

const hrefs = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('a')).map(link =>
    link.getAttribute('href'),
  );

describe('UserAvatar', () => {
  it('links to a safe href', () => {
    const { container } = render(
      <UserAvatar alt="Dev" href="https://example.org" />,
    );
    expect(hrefs(container)).toEqual(['https://example.org']);
  });

  it.each(UNSAFE_HREFS)('renders no link for %j', href => {
    const { container } = render(<UserAvatar alt="Dev" href={href} />);
    expect(container.querySelector('a')).toBeNull();
  });
});

describe('UserInfo', () => {
  const user = { name: 'Project developer', type: 'USER' as const };

  it('links the avatar and name to a safe href', () => {
    const { container } = render(
      <UserInfo user={{ ...user, link: '/profiles/abc' }} />,
    );
    expect(hrefs(container)).toEqual(['/profiles/abc', '/profiles/abc']);
  });

  it.each(UNSAFE_HREFS)('renders no link for %j', href => {
    const { container } = render(<UserInfo user={{ ...user, link: href }} />);
    expect(container.querySelector('a')).toBeNull();
    expect(screen.getByText('Project developer')).toBeInTheDocument();
  });
});

describe('ProfileHeaderInfos', () => {
  it('renders only the safe social links', () => {
    const { container } = render(
      <ProfileHeaderInfos
        variant="individual"
        LinkComponent={({ href, children }) => <a href={href}>{children}</a>}
        socialsLinks={[
          { href: 'https://x.com/regen_network', icon: <span>x</span> },
          ...UNSAFE_HREFS.map(href => ({ href, icon: <span>web</span> })),
        ]}
      />,
    );
    expect(hrefs(container)).toEqual(['https://x.com/regen_network']);
  });
});

describe('RoundLogoItemsList LinkWrapper', () => {
  it('links to a safe href', () => {
    const { container } = render(
      <LinkWrapper link={{ text: 'Rating', href: 'https://example.org' }}>
        Rating
      </LinkWrapper>,
    );
    expect(hrefs(container)).toEqual(['https://example.org']);
  });

  it.each(UNSAFE_HREFS)('renders no link for %j', href => {
    const { container } = render(
      <LinkWrapper link={{ text: 'Rating', href }}>Rating</LinkWrapper>,
    );
    expect(container.querySelector('a')).toBeNull();
    expect(screen.getByText('Rating')).toBeInTheDocument();
  });
});

describe('CreditClassCardItem', () => {
  it.each(UNSAFE_HREFS)('renders the methodology without href for %j', href => {
    const { container } = render(
      <CreditClassCardItem
        label="Methodology"
        link={{ text: 'My methodology', href }}
      />,
    );
    expect(hrefs(container)).toEqual([null]);
    expect(screen.getByText('My methodology')).toBeInTheDocument();
  });
});

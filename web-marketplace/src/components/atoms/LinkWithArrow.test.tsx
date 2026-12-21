import { render, screen } from '@testing-library/react';

import { LinkWithArrow } from './LinkWithArrow';

vi.mock('next/navigation', () => ({ useParams: () => ({}) }));

describe('LinkWithArrow', () => {
  it('renders a link from metadata', () => {
    render(
      <LinkWithArrow
        href="https://example.org/methodology"
        label="Methodology &amp; protocol"
      />,
    );

    const link = screen.getByRole('link', { name: 'Methodology & protocol' });
    expect(link).toHaveAttribute('href', 'https://example.org/methodology');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('renders a path on this site in the same tab', () => {
    render(<LinkWithArrow href="/project/C02-003" label="C02-003" />);

    const link = screen.getByRole('link', { name: 'C02-003' });
    expect(link.getAttribute('href')).toMatch(/\/project\/C02-003$/);
    expect(link).not.toHaveAttribute('target', '_blank');
  });

  it.each(['javascript:alert(document.cookie)', '//evil.example'])(
    'renders the label without a link for %s',
    href => {
      const { container } = render(
        <LinkWithArrow href={href} label="Click me" />,
      );

      expect(screen.getByText('Click me')).toBeInTheDocument();
      expect(container.querySelector('a')).toBeNull();
    },
  );

  it('renders no script, iframe or javascript: link from the label', () => {
    const { container } = render(
      <LinkWithArrow
        href="https://example.org"
        label={`Name<iframe srcdoc="<script>alert(1)</script>"></iframe><script>alert(2)</script><img src=x onerror=alert(3)><a href="javascript:alert(4)">x</a>`}
      />,
    );

    expect(
      container.querySelector('script, iframe, img, [srcdoc], [onerror]'),
    ).toBeNull();
    container.querySelectorAll('a').forEach(link => {
      expect(link.getAttribute('href') ?? '').not.toMatch(/javascript:/i);
    });
    expect(container).toHaveTextContent('Name');
  });

  it('renders a JSX label as is', () => {
    render(<LinkWithArrow href="/x" label={<span>JSX label</span>} />);

    expect(screen.getByText('JSX label').tagName).toBe('SPAN');
  });
});

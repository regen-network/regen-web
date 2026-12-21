import { renderToString } from 'react-dom/server';
import { fireEvent, render, screen } from 'web-components/test/test-utils';

import { isSafeHref } from '../../utils/safeHtml';
import ReadMore from '.';
import { truncate } from './truncate';

// Same lengths as the project story (ProjectStorySection.StoryText).
const MAX_LENGTH = 450;
const REST_MIN_LENGTH = 300;

const renderReadMore = (story: string) =>
  render(
    <ReadMore
      maxLength={MAX_LENGTH}
      restMinLength={REST_MIN_LENGTH}
      text="read"
      lessText="less"
      moreText="more"
    >
      {story}
    </ReadMore>,
  );

const expand = () =>
  fireEvent.click(screen.getByRole('button', { name: 'read more' }));

const ALLEGHENY_LINK =
  '<a href="https://alleghenylandtrust.org/" target="_blank" rel="noopener noreferrer">Allegheny Land Trust</a>';

const PAYLOADS = [
  `<iframe srcdoc="<script>fetch('/marketplace/v1/graphql',{credentials:'include'})</script>"></iframe>`,
  '<a href="javascript:alert(document.cookie)">click</a>',
  '<script>alert(1)</script>',
  '<img src="x" onerror="alert(1)">',
];

const EXECUTABLE =
  'script, style, iframe, img, svg, object, embed, form, input, meta, base, link';

const SENTENCE = 'This project protects forest land in western Pennsylvania. ';
const FILLER = SENTENCE.repeat(6);

/** Checks the story's content, without ReadMore's own button and its icon. */
function expectNothingExecutable(container: HTMLElement) {
  const content = container.cloneNode(true) as HTMLElement;
  content.querySelectorAll('button').forEach(button => button.remove());

  expect(content.querySelector(EXECUTABLE)).toBeNull();
  content.querySelectorAll('*').forEach(element => {
    element.getAttributeNames().forEach(name => {
      expect(name).not.toMatch(/^on|^srcdoc$/i);
    });
  });
  content.querySelectorAll('a').forEach(link => {
    const href = link.getAttribute('href');
    if (href !== null) expect(isSafeHref(href)).toBe(true);
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });
}

describe('ReadMore', () => {
  it('renders the C02-003 story link', () => {
    renderReadMore(`The project is managed by ${ALLEGHENY_LINK}.`);

    const link = screen.getByRole('link', { name: 'Allegheny Land Trust' });
    expect(link).toHaveAttribute('href', 'https://alleghenylandtrust.org/');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders no script, iframe or javascript: link from the payloads', () => {
    const story = `${FILLER}${PAYLOADS.join(' ')} ${FILLER}\n${PAYLOADS.join(
      '\n',
    )}\n${FILLER}`;
    const { container } = renderReadMore(story);
    expectNothingExecutable(container);

    expand();
    expect(screen.getByRole('button', { name: 'read less' })).toBeVisible();
    expectNothingExecutable(container);
    expect(screen.getAllByText('click')).toHaveLength(2);
  });

  it('renders no script or iframe on the server', () => {
    const html = renderToString(
      <ReadMore text="read" lessText="less" moreText="more">
        {`A short story. ${PAYLOADS.join(' ')}`}
      </ReadMore>,
    );

    expect(html).toContain('A short story.');
    expect(html).not.toMatch(
      /<(script|iframe|img)\b|javascript:|srcdoc|onerror|alert/i,
    );
  });

  it('renders plain text with line breaks as paragraphs', () => {
    const paragraphs = [
      FILLER.trim(),
      'A second paragraph about the land & its <3 forests.',
      FILLER.trim(),
      'The end.',
    ];
    const story = paragraphs.join('\n');
    const { container } = renderReadMore(story);
    const { truncated, rest } = truncate(
      story,
      MAX_LENGTH,
      REST_MIN_LENGTH,
      true,
    );
    expect(container.querySelector('p')).toHaveTextContent(
      truncated.replace(/\s+/g, ' ').trim(),
    );

    expand();
    const restParagraphs = rest.split('\n').filter(text => !!text);
    expect(restParagraphs).toEqual([FILLER.trim(), 'The end.']);
    // One paragraph element per line of the rest.
    const restElements = Array.from(container.querySelectorAll('p > p'));
    expect(
      restElements.map(element =>
        element.textContent?.replace('read less', '').trim(),
      ),
    ).toEqual(restParagraphs);
    expect(container.querySelector('a, strong, em, b, i')).toBeNull();
  });

  it('does not render broken markup when the story is cut inside a link', () => {
    // The sentence-based truncation splits on the dot in the link's domain.
    const story = `${FILLER}It is managed by ${ALLEGHENY_LINK}, a land trust. ${FILLER}${FILLER}`;
    const { truncated, rest } = truncate(
      story,
      MAX_LENGTH,
      REST_MIN_LENGTH,
      true,
    );
    expect(truncated.endsWith('<a href="https://alleghenylandtrust.')).toBe(
      true,
    );
    expect(rest.startsWith('org/"')).toBe(true);

    const { container } = renderReadMore(story);
    expect(container.querySelector('a')).toBeNull();
    expect(container.querySelector('p')).toHaveTextContent(
      `${FILLER}It is managed by`.trim(),
    );
    expect(container).not.toHaveTextContent('<a');

    expand();
    // The cut-off end of the tag is shown as text, never as a link.
    expect(container.querySelector('a')).toBeNull();
    expect(
      screen.getByText('Allegheny Land Trust, a land trust.', { exact: false }),
    ).toBeVisible();
    expectNothingExecutable(container);
  });
});

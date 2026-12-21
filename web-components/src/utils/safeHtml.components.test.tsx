import { ReactElement } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { render as rtlRender, screen } from 'web-components/test/test-utils';

import Action from '../components/action';
import { CreditClassCard } from '../components/cards/CreditClassCard/CreditClassCard';
import { ImageActionCard } from '../components/cards/ImageActionCard';
import MediaCard from '../components/cards/MediaCard/MediaCard';
import { TextOrIconFilePreview } from '../components/organisms/PostFiles/components/TextOrIconFilePreview';
import { getColors } from '../components/organisms/PostFiles/PostFiles.utils';
import regenTheme from '../theme/muiTheme';

const render = (ui: ReactElement) =>
  rtlRender(<ThemeProvider theme={regenTheme}>{ui}</ThemeProvider>);

// TextOrIconFilePreview measures its size; jsdom has no ResizeObserver.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// Components that render text users write in project, credit class or post
// metadata. Each must render it without anything executable.

const PAYLOAD =
  'User text<iframe srcdoc="<script>alert(1)</script>"></iframe>' +
  '<script>alert(2)</script><img src="x" onerror="alert(3)">' +
  '<a href="javascript:alert(4)" onclick="alert(5)">js link</a>' +
  '<svg onload="alert(6)"></svg>';

function expectNothingExecutable(container: HTMLElement) {
  expect(
    container.querySelector(
      'script, iframe, svg[onload], [srcdoc], [onerror], [onclick], [onload]',
    ),
  ).toBeNull();
  container.querySelectorAll('[href]').forEach(element => {
    expect(element.getAttribute('href')).not.toMatch(/^\s*javascript:/i);
  });
  expect(container.querySelector('img[src="x"]')).toBeNull();
  expect(container).toHaveTextContent('User text');
  expect(container).toHaveTextContent('js link');
}

describe('user-written HTML in components', () => {
  it('MediaCard name (project name on project cards)', () => {
    const { container } = render(
      <MediaCard imgSrc="/image.png" name={PAYLOAD} draftText="Draft" />,
    );
    expectNothingExecutable(container);
  });

  it('CreditClassCard title and description', () => {
    const { container } = render(
      <CreditClassCard
        title={PAYLOAD}
        subtitle="Credit class"
        description={PAYLOAD}
        creditClassTooltip=""
        methodologyLabel="Methodology"
        offsetGenerationMethodLabel="Offset generation method"
        imgSrc="/image.png"
      />,
    );
    expectNothingExecutable(container);
  });

  it('ImageActionCard title and description', () => {
    const { container } = render(
      <ImageActionCard
        title={PAYLOAD}
        description={PAYLOAD}
        imgSrc="/image.png"
        onClick={() => {}}
        btnText="Choose"
        draftText="Draft"
      />,
    );
    expectNothingExecutable(container);
  });

  it('Action description (land management actions)', () => {
    const { container } = render(
      <Action
        name="Action"
        description={PAYLOAD}
        imgSrc="/image.png"
        text="read"
        lessText="less"
        moreText="more"
      />,
    );
    expectNothingExecutable(container);
  });

  describe('TextOrIconFilePreview .docx preview', () => {
    const renderDocx = (preview: string) =>
      render(
        <TextOrIconFilePreview
          preview={preview}
          audio={false}
          csv={false}
          xls={false}
          json={false}
          docx
          colors={getColors(false, false, false, false, true)}
          iconSize="24px"
        />,
      );

    it('renders nothing executable', () => {
      expectNothingExecutable(renderDocx(PAYLOAD).container);
    });

    it('keeps headings, lists and tables, without attributes or images', () => {
      // The kind of HTML mammoth makes from a .docx.
      const { container } = renderDocx(
        '<h1>Monitoring report</h1><p>Intro <strong>bold</strong><sup>1</sup></p>' +
          '<ul><li>First</li><li>Second</li></ul><ol><li>One</li></ol>' +
          '<table><tbody><tr><th colspan="2">Head</th></tr><tr><td>A</td><td>B</td></tr></tbody></table>' +
          '<p><img src="data:image/png;base64,AAAA" alt="photo"><a id="_bookmark1"></a></p>',
      );

      expect(
        screen.getByRole('heading', { level: 1, name: 'Monitoring report' }),
      ).toBeInTheDocument();
      expect(container.querySelectorAll('li')).toHaveLength(3);
      expect(container.querySelector('ol li')).toHaveTextContent('One');
      expect(container.querySelector('th')).toHaveTextContent('Head');
      expect(container.querySelector('th')).not.toHaveAttribute('colspan');
      expect(container.querySelectorAll('td')).toHaveLength(2);
      expect(container.querySelector('sup')).toHaveTextContent('1');
      expect(container.querySelector('img')).toBeNull();
    });
  });
});

import { createEditProfileFormSchema } from './EditProfileForm.schema';

const schema = createEditProfileFormSchema({ _: (message: any) => message });

const parse = (links: { websiteLink?: string; twitterLink?: string }) =>
  schema.safeParse({
    name: 'Name',
    profileImage: null,
    backgroundImage: null,
    websiteLink: '',
    twitterLink: '',
    ...links,
  }).success;

describe('EditProfileForm schema', () => {
  it.each(['', 'https://regen.network', ' http://example.org ', 'Http://x.co'])(
    'accepts the link %j',
    link => {
      expect(parse({ websiteLink: link, twitterLink: link })).toBe(true);
    },
  );

  it.each([
    'javascript:alert(document.domain)',
    'javascript://x/%0aalert(1)',
    'data:text/html,<script>alert(1)</script>',
    'ftp://example.org',
    'example.org',
  ])('refuses the link %j', link => {
    expect(parse({ websiteLink: link })).toBe(false);
    expect(parse({ twitterLink: link })).toBe(false);
  });
});

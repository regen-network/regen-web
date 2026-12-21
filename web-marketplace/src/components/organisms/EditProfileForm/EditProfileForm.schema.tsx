import { z } from 'zod';

import { AccountType } from 'generated/graphql';
import { TranslatorType } from 'lib/i18n/i18n.types';

import { REQUIRED } from './EditProfileForm.constants';

// z.string().url() accepts any scheme, including javascript:, and these links
// are shown on public profile and project pages.
const httpUrl = z
  .string()
  .trim()
  .url()
  // Same message as z.string().url().
  // eslint-disable-next-line lingui/no-unlocalized-strings
  .regex(/^https?:\/\//i, 'Invalid url');

const baseSchema = z.object({
  profileType: z.nativeEnum(AccountType).optional(),
  name: z.string(),
  profileImage: z.union([z.string(), z.null()]),
  backgroundImage: z.union([z.string(), z.null()]),
  description: z.string().max(160).optional(),
  websiteLink: z.union([z.literal(''), httpUrl]),
  twitterLink: z.union([z.literal(''), httpUrl]),
});

type CreateSchemaParams = {
  _: TranslatorType;
};

export const createEditProfileFormSchema = ({ _ }: CreateSchemaParams) =>
  baseSchema.superRefine((data, ctx) => {
    if (!data.name || data.name.trim().length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['name'],
        message: _(REQUIRED),
      });
    }
  });

export type EditProfileFormSchemaType = z.infer<typeof baseSchema>;

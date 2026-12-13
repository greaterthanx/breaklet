import { defineCollection } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	// Starlight's interface text (src/content/i18n/<lang>.json). Declared so builds don't warn
	// that it's missing; add keys there to change labels like "On this page".
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};

import type { LanguageRegistration } from 'shiki/core';
import { createShikiAdapter } from '@mantine/code-highlight';

const grammars: Record<string, () => Promise<{ default: LanguageRegistration[] }>> = {
  bash: () => import('shiki/langs/bash.mjs'),
  css: () => import('shiki/langs/css.mjs'),
  html: () => import('shiki/langs/html.mjs'),
  javascript: () => import('shiki/langs/javascript.mjs'),
  json: () => import('shiki/langs/json.mjs'),
  jsx: () => import('shiki/langs/jsx.mjs'),
  markdown: () => import('shiki/langs/markdown.mjs'),
  scss: () => import('shiki/langs/scss.mjs'),
  tsx: () => import('shiki/langs/tsx.mjs'),
  typescript: () => import('shiki/langs/typescript.mjs'),
};

const aliases: Record<string, string> = {
  js: 'javascript',
  ts: 'typescript',
  md: 'markdown',
  sh: 'bash',
};

export const shikiAdapter = createShikiAdapter(
  async () => {
    const [{ createHighlighterCore }, { createJavaScriptRegexEngine }] = await Promise.all([
      import('shiki/core'),
      import('shiki/engine/javascript'),
    ]);

    return createHighlighterCore({ engine: createJavaScriptRegexEngine(), langs: [], themes: [] });
  },
  { resolveLanguage: (language) => grammars[aliases[language] || language] }
);

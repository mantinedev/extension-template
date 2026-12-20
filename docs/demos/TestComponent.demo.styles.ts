import type { CodeHighlightFileTreeCode } from '@mantine/code-highlight';

export const styles: CodeHighlightFileTreeCode[] = [
  {
    fileName: 'src/App.tsx',
    language: 'tsx',
    code: `import { TestComponent } from 'mantine-extension-template';
import classes from './App.module.css';

export function App() {
  return <TestComponent classNames={classes} label="Hello" />;
}`,
  },
  {
    fileName: 'src/App.module.css',
    language: 'css',
    code: `.root {
  border-radius: var(--mantine-radius-xl);
  padding: var(--mantine-spacing-xl);
}`,
  },
];

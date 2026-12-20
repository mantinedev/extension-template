import type { TestComponentFactory } from 'mantine-extension-template';
import type { StylesApiData } from '../components/styles-api.types';

export const TestComponentStylesApi: StylesApiData<TestComponentFactory> = {
  selectors: {
    root: 'Root element',
  },

  vars: {
    root: {
      '--test-component-color': 'Background color',
      '--test-component-text-color':
        'Label color resolved from the background and theme.autoContrast',
    },
  },

  modifiers: [
    { modifier: 'data-centered', selector: 'root', condition: 'The centered prop is set' },
  ],
};

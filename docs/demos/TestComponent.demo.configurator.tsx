import { MantineDemo } from '@mantinex/demo';
import { TestComponent } from 'mantine-extension-template';
import React from 'react';

const code = `
import { TestComponent } from 'mantine-extension-template';

function Demo() {
  return <TestComponent{{props}} />;
}
`;

function Wrapper(props: TestComponent.Props) {
  return <TestComponent {...props} />;
}

export const configurator: MantineDemo = {
  type: 'configurator',
  component: Wrapper,
  code,
  controls: [
    { type: 'color', prop: 'color', initialValue: 'blue', libraryValue: null },
    { type: 'string', prop: 'label', initialValue: 'Hello', libraryValue: 'Test component' },
    { type: 'boolean', prop: 'centered', initialValue: true, libraryValue: false },
  ],
};

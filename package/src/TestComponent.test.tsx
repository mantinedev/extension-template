import { render, screen, tests } from '@mantine-tests/core';
import React from 'react';
import { TestComponent, TestComponentProps, TestComponentStylesNames } from './TestComponent';

const defaultProps: TestComponentProps = {};

describe('@mantine/core/TestComponent', () => {
  tests.itSupportsSystemProps<TestComponentProps, TestComponentStylesNames>({
    component: TestComponent,
    props: defaultProps,
    polymorphic: true,
    mod: true,
    styleProps: true,
    extend: true,
    variant: true,
    size: true,
    classes: true,
    refType: HTMLDivElement,
    displayName: 'TestComponent',
    stylesApiSelectors: ['root'],
  });

  it('applies Styles API attributes and custom modifiers alongside the centered modifier', () => {
    const props: TestComponent.Props = {
      label: 'test-label',
      centered: true,
      mod: 'featured',
      attributes: { root: { 'aria-label': 'Example' } },
    };
    render(<TestComponent component="a" href="/" {...props} />);
    const root = screen.getByRole('link', { name: 'Example' });
    expect(root).toHaveTextContent('test-label');
    expect(root).toHaveAttribute('data-centered');
    expect(root).toHaveAttribute('data-featured');
  });
});

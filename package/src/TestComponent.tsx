import {
  Box,
  BoxProps,
  createVarsResolver,
  getContrastColor,
  getThemeColor,
  MantineColor,
  polymorphicFactory,
  PolymorphicFactory,
  StylesApiProps,
  useProps,
  useStyles,
} from '@mantine/core';
import React from 'react';
import classes from './TestComponent.module.css';

export type TestComponentStylesNames = 'root';
export type TestComponentCssVariables = {
  root: '--test-component-color' | '--test-component-text-color';
};

export interface TestComponentProps extends BoxProps, StylesApiProps<TestComponentFactory> {
  /** Label displayed inside the component @default 'Test component' */
  label?: React.ReactNode;

  /** Key of `theme.colors` or any CSS color for the background @default theme.primaryColor */
  color?: MantineColor;

  /** Centers the label horizontally @default false */
  centered?: boolean;
}

export type TestComponentFactory = PolymorphicFactory<{
  props: TestComponentProps;
  defaultComponent: 'div';
  defaultRef: HTMLDivElement;
  stylesNames: TestComponentStylesNames;
  vars: TestComponentCssVariables;
}>;

const defaultProps = {
  label: 'Test component',
} satisfies Partial<TestComponentProps>;

const varsResolver = createVarsResolver<TestComponentFactory>((theme, { color }) => ({
  root: {
    '--test-component-color': getThemeColor(color, theme),
    '--test-component-text-color': getContrastColor({ color, theme }),
  },
}));

export const TestComponent = polymorphicFactory<TestComponentFactory>((_props) => {
  const props = useProps('TestComponent', defaultProps, _props);
  const {
    classNames,
    className,
    style,
    styles,
    unstyled,
    attributes,
    vars,
    label,
    color,
    centered,
    mod,
    ...others
  } = props;

  const getStyles = useStyles<TestComponentFactory>({
    name: 'TestComponent',
    classes,
    props,
    className,
    style,
    classNames,
    styles,
    unstyled,
    attributes,
    vars,
    varsResolver,
  });

  return (
    <Box {...getStyles('root')} mod={[{ centered }, mod]} {...others}>
      {label}
    </Box>
  );
});

TestComponent.displayName = 'TestComponent';
TestComponent.classes = classes;
TestComponent.varsResolver = varsResolver;

export namespace TestComponent {
  export type Props = TestComponentProps;
  export type StylesNames = TestComponentStylesNames;
  export type CssVariables = TestComponentCssVariables;
  export type Factory = TestComponentFactory;
}

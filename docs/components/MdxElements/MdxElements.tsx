import { CodeHighlight, CodeHighlightFileTree } from '@mantine/code-highlight';
import { Anchor, Code, FOCUS_CLASS_NAMES, Image, Title } from '@mantine/core';
import { Demo } from '@mantinex/demo';
import cx from 'clsx';
import type { MDXComponents } from 'mdx/types';
import React from 'react';
import { MdxInfo } from '../MdxInfo/MdxInfo';
import classes from './MdxElements.module.css';

export function MdxTitle({
  id,
  children,
  order = 2,
  ...others
}: React.ComponentPropsWithoutRef<typeof Title>) {
  return (
    <Title id={id} data-heading order={order} className={classes.title} {...others}>
      {id ? (
        <a className={cx(classes.titleLink, FOCUS_CLASS_NAMES.auto)} href={`#${id}`}>
          {children}
        </a>
      ) : (
        children
      )}
    </Title>
  );
}

export const h = (order: 1 | 2 | 3 | 4 | 5 | 6) => (props: any) => (
  <MdxTitle order={order} {...props} />
);

export function MdxPre({ children }: React.ComponentPropsWithoutRef<'pre'>) {
  if (!React.isValidElement<{ className?: string; children: string }>(children)) {
    return <pre>{children}</pre>;
  }

  const language = children.props.className?.match(/language-(\S+)/)?.[1] || 'tsx';
  return (
    <CodeHighlight
      className={classes.code}
      radius="md"
      withBorder
      code={children.props.children}
      language={language}
    />
  );
}

export function MdxParagraph(props: React.ComponentPropsWithoutRef<'p'>) {
  return <p className={classes.paragraph} {...props} />;
}

export function MdxUl(props: React.ComponentPropsWithoutRef<'ul'>) {
  return <ul className={classes.ul} {...props} />;
}

export function MdxLi(props: React.ComponentPropsWithoutRef<'li'>) {
  return <li className={classes.li} {...props} />;
}

export function MdxLink({ href, ...others }: React.ComponentPropsWithoutRef<'a'>) {
  return <Anchor className={classes.link} href={href} {...others} />;
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    img: Image as any,
    ul: MdxUl,
    li: MdxLi,
    p: MdxParagraph,
    a: MdxLink,
    code: Code as any,
    blockquote: MdxInfo,
    h1: h(1),
    h2: h(2),
    h3: h(3),
    h4: h(4),
    h5: h(5),
    h6: h(6),
    pre: MdxPre,
    CodeHighlightFileTree,
    Demo,
    ...components,
  };
}

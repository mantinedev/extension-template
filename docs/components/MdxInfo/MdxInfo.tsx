import { Blockquote, BlockquoteProps } from '@mantine/core';
import { IconInfoCircle } from '@tabler/icons-react';
import cx from 'clsx';
import classes from './MdxInfo.module.css';

export function MdxInfo({ className, ...others }: BlockquoteProps) {
  return (
    <Blockquote
      className={cx(classes.root, className)}
      icon={<IconInfoCircle aria-hidden />}
      {...others}
    />
  );
}

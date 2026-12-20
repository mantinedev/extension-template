import { Anchor, DataList, Group } from '@mantine/core';
import React from 'react';

interface PageHeaderLinkProps {
  link?: string;
  label: React.ReactNode;
  icon: React.ReactNode;
  children: React.ReactNode;
}

export function PageHeaderLink({ label, icon, children, link }: PageHeaderLinkProps) {
  const content = (
    <Group component="span" gap="xs" wrap="nowrap" display="inline-flex">
      {icon}
      <span>{children}</span>
    </Group>
  );

  return (
    <DataList.Item>
      <DataList.ItemLabel visibleFrom="sm">{label}</DataList.ItemLabel>
      <DataList.ItemValue>
        {link ? (
          <Anchor href={link} target="_blank" rel="noreferrer" inherit c="inherit">
            {content}
          </Anchor>
        ) : (
          content
        )}
      </DataList.ItemValue>
    </DataList.Item>
  );
}

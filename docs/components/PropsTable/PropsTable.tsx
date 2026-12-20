import { Highlight, Table, Text } from '@mantine/core';
import React from 'react';
import { TableError } from '../TableError';
import { TableInlineCode } from '../TableInlineCode';

export interface DocgenProp {
  defaultValue: string | null;
  description: string;
  name: string;
  required: boolean;
  type: {
    name: string;
  };
}

export type Docgen = Record<string, { props: Record<string, DocgenProp> }>;

interface PropsTableProps {
  component: string;
  query: string;
  data: Docgen;
}

export function PropsTable({ component, query, data }: PropsTableProps) {
  if (!data[component]) {
    return <TableError errorOf="props" />;
  }

  const search = query.trim().toLowerCase();
  const rows = Object.values(data[component].props)
    .filter((prop) => prop.name.toLowerCase().includes(search))
    .map((prop) => (
      <Table.Tr key={prop.name}>
        <Table.Td style={{ whiteSpace: 'nowrap' }}>
          <Highlight highlight={search} component="span" fz="sm">
            {prop.name}
          </Highlight>

          {prop.required && (
            <Text component="sup" c="red" fz="xs">
              {' '}
              *
            </Text>
          )}
        </Table.Td>

        <Table.Td>
          <TableInlineCode>{prop.type.name}</TableInlineCode>
        </Table.Td>
        <Table.Td>
          <Text fz="sm" dangerouslySetInnerHTML={{ __html: prop.description }} />
          {prop.defaultValue !== null && (
            <Text fz="sm">
              Default value: <code>{prop.defaultValue}</code>
            </Text>
          )}
        </Table.Td>
      </Table.Tr>
    ));

  if (rows.length === 0) {
    return (
      <Text c="dimmed" mb="xl" fz="sm">
        Nothing found
      </Text>
    );
  }

  return (
    <Table.ScrollContainer minWidth={800}>
      <Table layout="fixed">
        <Table.Thead>
          <Table.Tr>
            <Table.Th w={210}>Name</Table.Th>
            <Table.Th w={310}>Type</Table.Th>
            <Table.Th>Description</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  );
}

import { Container, Tabs } from '@mantine/core';
import { IconAdjustments, IconCode, IconFileText } from '@tabler/icons-react';
import { useRouter } from 'next/router';
import React from 'react';
import { type Docgen, PropsTablesList } from '../PropsTable';
import { type StylesApiData, StylesApiTablesList } from '../StylesApiTable';
import { TableOfContents } from '../TableOfContents';
import classes from './DocsTabs.module.css';

interface DocsTabsProps {
  children: React.ReactNode;
  docgen: Docgen;
  stylesApiData?: Record<string, StylesApiData>;
  componentsProps?: string[];
  componentsStyles?: string[];
  componentPrefix?: string;
}

export function DocsTabs({
  children,
  docgen,
  componentsProps,
  componentsStyles,
  stylesApiData,
  componentPrefix,
}: DocsTabsProps) {
  const router = useRouter();
  const hasProps = !!componentsProps?.length;
  const hasStyles = !!componentsStyles?.length && !!stylesApiData;
  const activeTab =
    (hasProps && router.query.t === 'props') || (hasStyles && router.query.t === 'styles-api')
      ? router.query.t
      : 'docs';
  const content = (
    <div className={classes.contentWrapper}>
      <div className={classes.main} id="mdx">
        {children}
      </div>
      <TableOfContents />
    </div>
  );

  if (!hasProps && !hasStyles) {
    return <Container size="lg">{content}</Container>;
  }

  return (
    <Tabs
      variant="contained"
      value={activeTab}
      classNames={{ list: classes.tabsList, tab: classes.tab }}
      keepMounted={false}
      radius="md"
      onChange={(value) => {
        router.replace(
          value === 'docs' ? router.pathname : `${router.pathname}?t=${value}`,
          undefined,
          {
            scroll: false,
          }
        );
      }}
    >
      <div className={classes.tabsWrapper}>
        <Container size="lg">
          <Tabs.List aria-label="Documentation sections">
            <Tabs.Tab value="docs">
              <div className={classes.tabInner}>
                <IconFileText size={20} stroke={1.5} className={classes.tabIcon} />
                Documentation
              </div>
            </Tabs.Tab>
            {hasProps && (
              <Tabs.Tab value="props">
                <div className={classes.tabInner}>
                  <IconCode size={20} stroke={1.5} className={classes.tabIcon} />
                  Props
                </div>
              </Tabs.Tab>
            )}
            {hasStyles && (
              <Tabs.Tab value="styles-api">
                <div className={classes.tabInner}>
                  <IconAdjustments size={20} stroke={1.5} className={classes.tabIcon} />
                  Styles API
                </div>
              </Tabs.Tab>
            )}
          </Tabs.List>
        </Container>
      </div>

      <Container size="lg">
        <Tabs.Panel value="docs" tabIndex={-1}>
          {content}
        </Tabs.Panel>

        {hasProps && (
          <Tabs.Panel value="props" tabIndex={-1} className={classes.tabContent}>
            <PropsTablesList
              components={componentsProps}
              data={docgen}
              componentPrefix={componentPrefix}
            />
          </Tabs.Panel>
        )}

        {hasStyles && (
          <Tabs.Panel value="styles-api" tabIndex={-1} className={classes.tabContent}>
            <StylesApiTablesList
              data={stylesApiData}
              components={componentsStyles}
              componentPrefix={componentPrefix}
            />
          </Tabs.Panel>
        )}
      </Container>
    </Tabs>
  );
}

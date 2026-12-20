import { ScrollArea, TableOfContents as MantineTableOfContents, Text } from '@mantine/core';
import { useRouter } from 'next/router';
import classes from './TableOfContents.module.css';

export function TableOfContents() {
  const router = useRouter();

  return (
    <nav className={classes.wrapper} aria-label="Table of contents">
      <Text className={classes.title}>Table of contents</Text>
      <ScrollArea.Autosize mah="calc(100vh - 172px)" type="never">
        <MantineTableOfContents
          className={classes.items}
          scrollSpyOptions={{ selector: '#mdx [data-heading][id]:not(h1)', offset: 76 }}
          getControlProps={({ data }) => ({
            component: 'a',
            href: `#${data.id}`,
            children: data.value,
            onClick: (event) => {
              if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                event.preventDefault();
                router.replace(`${router.pathname}#${data.id}`);
              }
            },
          })}
        />
      </ScrollArea.Autosize>
    </nav>
  );
}

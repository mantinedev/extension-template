import { CodeHighlightTabs } from '@mantine/code-highlight';
import { useLocalStorage } from '@mantine/hooks';
import { NpmIcon, YarnIcon } from '@mantinex/dev-icons';

interface MdxNpmScriptProps {
  yarnScript: string;
  npmScript: string;
}

export function MdxNpmScript({ yarnScript, npmScript }: MdxNpmScriptProps) {
  const [tab, setTab] = useLocalStorage({ key: 'script-tab-value', defaultValue: 'yarn' });

  return (
    <CodeHighlightTabs
      withBorder
      radius="md"
      activeTab={tab === 'npm' ? 1 : 0}
      onTabChange={(index) => setTab(index === 1 ? 'npm' : 'yarn')}
      code={[
        { fileName: 'yarn', language: 'bash', code: yarnScript, icon: <YarnIcon size={16} /> },
        { fileName: 'npm', language: 'bash', code: npmScript, icon: <NpmIcon size={16} /> },
      ]}
    />
  );
}

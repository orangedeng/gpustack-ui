import { QuestionCircleOutlined } from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { Flex, Form, Switch, Tooltip } from 'antd';
import { createStyles } from 'antd-style';
import type { NamePath } from 'antd/es/form/interface';
import type { ReactNode } from 'react';
import { LB_POLICY_SECTION_META } from '../../config';
import type { FormData } from '../../config/types';

const useStyles = createStyles(({ css }) => ({
  section: css`
    padding-block: var(--ant-padding);

    & + & {
      border-block-start: 1px solid var(--ant-color-border-secondary);
    }
  `,
  title: css`
    color: var(--ant-color-text-tertiary);
    font-size: var(--ant-font-size);
  `,
  help: css`
    color: var(--ant-color-text-tertiary);
    cursor: help;
  `
}));

const PolicyPluginSection = ({
  plugin,
  switchName: switchNameOverride,
  onSwitchChange,
  titleExtra,
  children
}: {
  plugin: keyof typeof LB_POLICY_SECTION_META;
  // Replaces ['plugins', plugin, 'enabled'] for a section whose switch is
  // not a plugin's `enabled` flag.
  switchName?: NamePath;
  onSwitchChange?: (checked: boolean) => void;
  // An inline action after the title's help icon, shown while enabled (the
  // small link style used by "Generate from targets").
  titleExtra?: ReactNode;
  children: ReactNode;
}) => {
  const intl = useIntl();
  const { styles } = useStyles();
  const form = Form.useFormInstance<FormData>();
  const switchName = switchNameOverride ?? ['plugins', plugin, 'enabled'];
  const enabled = !!Form.useWatch(switchName, form);
  const { titleId, tipsId } = LB_POLICY_SECTION_META[plugin];

  return (
    <div className={styles.section}>
      <Flex
        align="center"
        justify="space-between"
        gap="small"
        style={{ marginBottom: enabled ? 'var(--ant-margin)' : 0 }}
      >
        <Flex
          component="span"
          align="center"
          gap="var(--ant-padding-xs)"
          className={styles.title}
        >
          {intl.formatMessage({ id: titleId })}
          <Tooltip title={intl.formatMessage({ id: tipsId })}>
            <QuestionCircleOutlined className={styles.help} />
          </Tooltip>
          {enabled && titleExtra}
        </Flex>
        <Form.Item name={switchName} valuePropName="checked" noStyle>
          <Switch size="small" onChange={onSwitchChange} />
        </Form.Item>
      </Flex>
      {enabled && children}
    </div>
  );
};

export default PolicyPluginSection;

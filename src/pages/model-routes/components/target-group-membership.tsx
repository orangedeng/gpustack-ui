import { ThemeTag } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Dropdown, Flex, Tooltip } from 'antd';
import { createStyles } from 'antd-style';
import { useState } from 'react';

interface TargetGroupMembershipProps {
  // Group names this target belongs to.
  value: string[];
  // Names it may pick from: the route's defined groups.
  options: string[];
  onChange: (next: string[]) => void;
}

const useStyles = createStyles(({ css }) => ({
  // The preposition is the trigger, but reads as plain text until pointed
  // at: no caret (it would be the loudest mark in a card title), just a
  // primary color and a dotted underline on hover to say "clickable".
  trigger: css`
    color: var(--ant-color-text-secondary);

    &:hover,
    &:focus-visible {
      color: var(--ant-color-primary);
      text-decoration: underline dotted;
    }
  `
}));

// A target's group membership, inline in its card title: the preposition
// is the trigger that opens a dropdown of the defined groups to toggle, and
// the joined groups follow it as closable tags -- "title · In [vip] [default]".
// The dropdown stays open across picks; clicking outside or the trigger
// closes it.
const TargetGroupMembership = ({
  value,
  options,
  onChange
}: TargetGroupMembershipProps) => {
  const intl = useIntl();
  const { styles } = useStyles();
  const [open, setOpen] = useState(false);
  const tips = intl.formatMessage({ id: 'routes.form.target.inGroups.tips' });

  const toggle = (name: string) =>
    onChange(
      value.includes(name)
        ? value.filter((item) => item !== name)
        : [...value, name]
    );

  return (
    // The link, the tags' close buttons and the dropdown live inside the card
    // header, whose click toggles the card: nothing here may reach it.
    <Flex
      component="span"
      align="center"
      // The same breathing room as the "·" before "In": the preposition
      // must not touch the first tag.
      gap={8}
      onClick={(e) => e.stopPropagation()}
    >
      <Dropdown
        open={open}
        trigger={['click']}
        onOpenChange={(next, info) => {
          if (info.source === 'trigger') {
            setOpen(next);
          }
        }}
        menu={{
          multiple: true,
          selectable: true,
          selectedKeys: value,
          items: options.map((name) => ({ key: name, label: name })),
          onClick: ({ key }) => toggle(key)
        }}
      >
        <Tooltip title={tips}>
          <Button
            type="text"
            size="small"
            className={styles.trigger}
            aria-label={tips}
            style={{ padding: 0, height: 'auto', fontSize: 'inherit' }}
          >
            {intl.formatMessage({ id: 'routes.form.target.inGroups' })}
          </Button>
        </Tooltip>
      </Dropdown>
      {value.map((name) => (
        <ThemeTag
          key={name}
          closable
          onClose={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggle(name);
          }}
        >
          {name}
        </ThemeTag>
      ))}
    </Flex>
  );
};

export default TargetGroupMembership;

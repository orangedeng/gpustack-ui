import { PlusOutlined } from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { Button, Flex, Form, Tabs, Typography } from 'antd';
import { createStyles } from 'antd-style';
import { useMemo, useState } from 'react';
import { LB_DEFAULT_GROUP_NAME } from '../../config';
import type { FormData, LbGroupFormItem } from '../../config/types';
import {
  emptyGroupRow,
  groupsByModel,
  nextGroupName,
  validateGroup,
  validateGroups
} from '../../utils/lb-groups';
import EditableTabLabel from './editable-tab-label';
import PolicyPluginSection from './policy-plugin-section';
import TargetGroupItem from './target-group-item';

export const GROUPS_PATH: ['plugins', 'lb', 'groups'] = [
  'plugins',
  'lb',
  'groups'
];
// Form-only switch: stripped before submit, never a server field.
export const GROUPS_ENABLED_PATH: ['plugins', 'lb', 'groupsEnabled'] = [
  'plugins',
  'lb',
  'groupsEnabled'
];

// Register the row list without forwarding it to a DOM input.
const FieldRegistrar = ({ children }: { children?: React.ReactNode }) => (
  <>{children}</>
);

// Tab key of the add entry; never a group's index.
const ADD_TAB_KEY = '__add__';

const useStyles = createStyles(({ css }) => ({
  empty: css`
    padding-block: var(--ant-padding-lg);
    border: 1px dashed var(--ant-color-border);
    border-radius: var(--ant-border-radius-lg);
    background-color: var(--ant-color-bg-elevated);
  `,
  // Underline tabs (antd's default type): no boxes, a hairline under the row
  // and the ink bar under the open group. antd renders no close button
  // outside editable-card, so each label carries its own (see `remove`), a
  // quiet icon that turns red on hover to say "delete".
  tabs: css`
    .ant-tabs-tab {
      gap: var(--ant-margin-xxs);
    }
  `,
  // The add entry is a bare "+" sitting in the tab row: no underline of
  // its own (it never becomes active), no extra padding around the icon.
  addTab: css`
    &.ant-tabs-tab {
      padding-inline: var(--ant-padding-xs);

      .ant-tabs-tab-btn {
        padding: 0;
      }
    }
  `
}));

// Target groups, a peer of the policy cards: route-level matchers a target
// joins by listing the group's name (targets.tsx). One tab per group, the
// tab label being the name, renamed through its edit icon); the tab order is the
// first-match order. Switched off, the definitions and every target's
// membership are cleared -- "off" is "no groups", like a disabled plugin
// card, not "keep but ignore".
// A resolved model name and the targets (by form index) that serve it.
export interface TargetsByModelEntry {
  model: string;
  indexes: number[];
}

const TargetGroupsSection = ({
  getTargetsByModel
}: {
  // Targets grouped by their resolved model name (targets.tsx); "By model
  // name" builds one group per entry and joins those targets to it.
  getTargetsByModel?: () => TargetsByModelEntry[];
}) => {
  const intl = useIntl();
  const { styles } = useStyles();
  const form = Form.useFormInstance<FormData>();
  // Input values must update synchronously; useWatch notifies in a later task.
  const [groups, setGroups] = useState<LbGroupFormItem[]>(
    () => form.getFieldValue(GROUPS_PATH) || []
  );
  const [activeKey, setActiveKey] = useState('0');
  const enabled = !!Form.useWatch(GROUPS_ENABLED_PATH, form);

  const updateGroups = (rows: LbGroupFormItem[]) => {
    setGroups(rows);
    form.setFieldValue(GROUPS_PATH, rows);
    // setFieldValue does not trigger validation; re-run it while an error is
    // showing so a fixed row clears its message.
    if (form.getFieldError(GROUPS_PATH).length) {
      form.validateFields([GROUPS_PATH]).catch(() => {});
    }
  };

  // Rewrite target memberships in the form store. Removals send an explicit
  // empty list where the list becomes empty -- an omitted `groups` means
  // "leave untouched" on the server -- and leave unrelated targets alone so
  // their rows register no phantom change.
  const patchMemberships = (rewrite: (names: string[]) => string[]) => {
    const targets: FormData['targets'] = form.getFieldValue('targets') || [];
    form.setFieldValue(
      'targets',
      targets.map((target) => {
        if (!target?.groups?.length) {
          return target;
        }
        const current = target.groups;
        const next = rewrite(current);
        return next.length === current.length &&
          next.every((name, i) => name === current[i])
          ? target
          : { ...target, groups: next };
      })
    );
  };

  const updateGroup = (index: number, next: LbGroupFormItem) =>
    updateGroups(groups.map((group, i) => (i === index ? next : group)));

  // New groups land first, next to the add entry -- and so ahead of the
  // `default` catch-all, which must stay last under first-match.
  const insertGroups = (rows: LbGroupFormItem[]) => {
    updateGroups([...rows, ...groups]);
    setActiveKey('0');
  };

  // A new group starts as an empty Custom group (both editors); the name is
  // the first free `group-N` until the user renames the tab.
  const addGroup = () =>
    insertGroups([{ ...emptyGroupRow(), name: nextGroupName(groups) }]);

  // One group per model the targets resolve to, named after the model, with
  // every target serving it joined -- a shortcut over adding a group and
  // renaming it. No condition is written; the user fills those in. Targets
  // whose model is not resolved yet (no deployment / provider picked) get
  // no group.
  const addGroupsByModel = () => {
    const entries = getTargetsByModel?.() || [];
    const created = groupsByModel(
      entries.map((entry) => entry.model),
      groups.map((group) => group.name.trim())
    );
    if (!created.length) {
      return;
    }
    const targets: FormData['targets'] = form.getFieldValue('targets') || [];
    const joins: string[][] = targets.map(() => []);
    entries.forEach((entry, i) => {
      entry.indexes.forEach((index) => {
        if (joins[index] && !joins[index].includes(created[i].group.name)) {
          joins[index].push(created[i].group.name);
        }
      });
    });
    form.setFieldValue(
      'targets',
      targets.map((target, index) =>
        joins[index].length
          ? { ...target, groups: [...(target?.groups || []), ...joins[index]] }
          : target
      )
    );
    insertGroups(created.map((entry) => entry.group));
  };

  const removeGroup = (index: number) => {
    const name = groups[index]?.name?.trim();
    updateGroups(groups.filter((_group, i) => i !== index));
    setActiveKey(String(Math.max(0, index - 1)));
    if (name) {
      patchMemberships((names) => names.filter((n) => n !== name));
    }
  };

  // A rename follows the targets that list the old name, so the membership
  // survives the edit instead of turning into a dangling reference.
  const renameGroup = (index: number, name: string) => {
    const previous = groups[index]?.name?.trim();
    updateGroup(index, { ...groups[index], name });
    if (previous && previous !== name) {
      patchMemberships((names) =>
        names.map((n) => (n === previous ? name : n))
      );
    }
  };

  // The seeded catch-all. Its empty match shadows every group after it under
  // first-match, so new groups are added ahead of it (addGroup inserts
  // first); deleting or renaming it lifts the pin.

  const handleSwitchChange = (checked: boolean) => {
    if (checked) {
      // On: start from the default group -- the explicit form of the
      // implicit "requests matching no group use every target" rule -- and
      // put every existing target in it. A catch-all that some target lists
      // narrows all unmatched traffic to its members, so a target left in no
      // group would silently stop receiving traffic.
      if (groups.length === 0) {
        updateGroups([{ ...emptyGroupRow(), name: LB_DEFAULT_GROUP_NAME }]);
        const targets: FormData['targets'] =
          form.getFieldValue('targets') || [];
        form.setFieldValue(
          'targets',
          targets.map((target) =>
            target?.groups?.includes(LB_DEFAULT_GROUP_NAME)
              ? target
              : {
                  ...target,
                  groups: [...(target?.groups || []), LB_DEFAULT_GROUP_NAME]
                }
          )
        );
        setActiveKey('0');
      }
      return;
    }
    updateGroups([]);
    patchMemberships(() => []);
  };

  // Per-tab error ids, in one pass so duplicates know the earlier names.
  const rowErrors = useMemo(() => {
    const seen = new Set<string>();
    return groups.map((group) => {
      const messageId = validateGroup(group, seen);
      seen.add(group.name.trim());
      return messageId;
    });
  }, [groups]);

  const unnamed = intl.formatMessage({ id: 'routes.lb.groups.unnamed' });
  const addLabel = intl.formatMessage({ id: 'routes.lb.groups.add' });
  const editLabel = intl.formatMessage({ id: 'routes.lb.groups.edit' });
  const removeLabel = intl.formatMessage({ id: 'routes.lb.groups.remove' });

  return (
    <PolicyPluginSection
      plugin="lb-groups"
      switchName={GROUPS_ENABLED_PATH}
      onSwitchChange={handleSwitchChange}
      // Same small inline link as "Generate from targets" on the decision
      // service criteria: one group per target model, those targets joined.
      titleExtra={
        <Button
          type="link"
          onClick={addGroupsByModel}
          style={{
            marginLeft: 8,
            padding: 0,
            height: 'auto',
            fontSize: 12,
            lineHeight: 1
          }}
        >
          {intl.formatMessage({ id: 'routes.lb.groups.byModel' })}
        </Button>
      }
    >
      <Form.Item
        name={GROUPS_PATH}
        hidden
        noStyle
        rules={[
          {
            validator(rule, value) {
              if (!enabled) {
                return Promise.resolve();
              }
              const messageId = validateGroups(value);
              return messageId
                ? Promise.reject(intl.formatMessage({ id: messageId }))
                : Promise.resolve();
            }
          }
        ]}
      >
        <FieldRegistrar />
      </Form.Item>
      {groups.length === 0 ? (
        <Flex
          className={styles.empty}
          justify="center"
          data-field="lb_groups_add"
        >
          <Button type="link" onClick={addGroup} data-field="lb_groups_add">
            <PlusOutlined />
            {addLabel}
          </Button>
        </Flex>
      ) : (
        <Tabs
          className={styles.tabs}
          size="small"
          activeKey={activeKey}
          onChange={setActiveKey}
          items={[
            // The add entry is pinned first; a new group lands right next to
            // it, ahead of every existing group (and of `default`, which
            // stays last as the catch-all).
            {
              key: ADD_TAB_KEY,
              closable: false,
              className: styles.addTab,
              label: (
                <Button
                  type="text"
                  size="small"
                  aria-label={addLabel}
                  title={addLabel}
                  icon={<PlusOutlined />}
                  onClick={(e) => {
                    e.stopPropagation();
                    addGroup();
                  }}
                />
              ),
              children: null
            },
            ...groups.map((group, index) => {
              // Fixed-meaning groups -- the `default` catch-all, and a stored
              // definition carrying a model condition (no editor for it) --
              // have nothing to edit, so their tab offers an explanation and
              // the remove control only; `default` cannot change its name
              // either.
              const isDefault = group.name.trim() === LB_DEFAULT_GROUP_NAME;
              const readOnly = isDefault || !!group.model;
              const tipsId = isDefault
                ? 'routes.lb.groups.default.tips'
                : 'routes.lb.groups.model.tips';
              return {
                key: String(index),
                closable: false,
                label: (
                  <EditableTabLabel
                    value={group.name}
                    placeholder={unnamed}
                    invalid={!readOnly && rowErrors[index] != null}
                    errorTitle={
                      rowErrors[index]
                        ? intl.formatMessage({ id: rowErrors[index] })
                        : undefined
                    }
                    active={activeKey === String(index)}
                    readOnly={readOnly}
                    editTitle={editLabel}
                    removeTitle={removeLabel}
                    onRename={(name) => renameGroup(index, name)}
                    onRemove={() => removeGroup(index)}
                  />
                ),
                children: readOnly ? (
                  <Typography.Text
                    type="secondary"
                    style={{ fontSize: 'var(--ant-font-size-sm)' }}
                  >
                    {intl.formatMessage({ id: tipsId }, { model: group.model })}
                  </Typography.Text>
                ) : (
                  <TargetGroupItem
                    item={group}
                    onChange={(next) => updateGroup(index, next)}
                  />
                )
              };
            })
          ]}
        />
      )}
      {/* The list field is registered hidden, so its validation error has
          nowhere to render — surface it here or an invalid group blocks the
          submit silently. */}
      <Form.Item noStyle shouldUpdate={() => true}>
        {() => (
          <Typography.Paragraph type="danger" style={{ marginBottom: 0 }}>
            <Form.ErrorList errors={form.getFieldError(GROUPS_PATH)} />
          </Typography.Paragraph>
        )}
      </Form.Item>
    </PolicyPluginSection>
  );
};

export default TargetGroupsSection;

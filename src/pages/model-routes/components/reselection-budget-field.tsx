import { QuestionCircleOutlined } from '@ant-design/icons';
import { IconFont, InputNumber } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Divider, Flex, Form, Tooltip } from 'antd';
import { createStyles } from 'antd-style';
import { useState } from 'react';
import { LB_RESELECTIONS } from '../config';
import type { FormData } from '../config/types';

type BudgetKey = 'max_reselections' | 'fallback_max_reselections';

// The two per-tier budgets the Advanced seam edits. Order is render order.
const BUDGETS: { key: BudgetKey; labelId: string; tipsId: string }[] = [
  {
    key: 'max_reselections',
    labelId: 'routes.lb.failoverRetries',
    tipsId: 'routes.lb.failoverRetries.tips'
  },
  {
    key: 'fallback_max_reselections',
    labelId: 'routes.lb.fallbackFailoverRetries',
    tipsId: 'routes.lb.fallbackFailoverRetries.tips'
  }
];

const budgetPath = (key: BudgetKey): ['plugins', 'lb', BudgetKey] => [
  'plugins',
  'lb',
  key
];

const useStyles = createStyles(({ css }) => ({
  advancedToggle: css`
    height: var(--ant-control-height-sm);
    margin-inline-start: calc(0px - var(--ant-padding-xs));
    padding-inline: var(--ant-padding-xs);
    font-size: var(--ant-font-size-sm);
    color: var(--ant-color-text-secondary);

    &&:focus-visible {
      outline: 2px solid var(--ant-color-primary);
      outline-offset: 2px;
    }
  `,
  // One row, two equal columns: the two limits are peers (main / fallback)
  // and each is a single number, so stacking them wastes a row.
  fields: css`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--ant-margin-sm);
  `
}));

// The budgets are the LB plugin's own knobs (it enforces them per tier in
// the wasm context role), so they sit with the fallback target and apply in
// both routing modes. Only a route that re-selects somewhere (either budget
// above 0) auto-reveals the seam; 0 is the server default and means the
// tier answers after its first attempt.
const ReselectionBudgetField = () => {
  const intl = useIntl();
  const { styles } = useStyles();
  const form = Form.useFormInstance<FormData>();
  const [open, setOpen] = useState(() =>
    BUDGETS.some(
      ({ key }) => (form.getFieldValue(budgetPath(key)) as number) > 0
    )
  );

  const label = (labelId: string, tipsId: string) => (
    <span>
      {intl.formatMessage({ id: labelId })}
      <Tooltip title={intl.formatMessage({ id: tipsId })}>
        <QuestionCircleOutlined
          style={{
            marginLeft: 4,
            fontSize: 12,
            color: 'var(--ant-color-text-tertiary)',
            cursor: 'help'
          }}
        />
      </Tooltip>
    </span>
  );

  return (
    <div style={{ marginTop: open ? 'var(--ant-margin)' : 0 }}>
      {!open && (
        <Divider style={{ marginBottom: 0 }}>
          <Button
            type="text"
            size="small"
            aria-expanded={false}
            className={styles.advancedToggle}
            onClick={() => {
              setOpen(true);
              // Seed an unset budget with the server default so the input
              // shows a number and the PUT compares equal to what is stored.
              BUDGETS.forEach(({ key }) => {
                if (form.getFieldValue(budgetPath(key)) == null) {
                  form.setFieldValue(
                    budgetPath(key),
                    LB_RESELECTIONS.defaultValue
                  );
                }
              });
            }}
          >
            <Flex component="span" align="center" gap="var(--ant-padding-xxs)">
              {intl.formatMessage({ id: 'routes.form.target.advanced' })}
              <IconFont type="icon-down" style={{ fontSize: 12 }} />
            </Flex>
          </Button>
        </Divider>
      )}
      {open && (
        <div className={styles.fields}>
          {BUDGETS.map(({ key, labelId, tipsId }) => (
            <Form.Item key={key} name={budgetPath(key)} noStyle>
              <InputNumber
                label={label(labelId, tipsId)}
                min={LB_RESELECTIONS.min}
                max={LB_RESELECTIONS.max}
                precision={0}
                controls={false}
                style={{ width: '100%' }}
              />
            </Form.Item>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReselectionBudgetField;

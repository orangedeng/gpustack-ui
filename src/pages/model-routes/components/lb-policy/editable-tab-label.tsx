import {
  CloseOutlined,
  EditOutlined,
  ExclamationCircleFilled
} from '@ant-design/icons';
import { Button, Input, Tooltip } from 'antd';
import { createStyles } from 'antd-style';
import { useEffect, useRef, useState } from 'react';

const useStyles = createStyles(({ css }) => ({
  label: css`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    // An inline-flex box takes its baseline from its first item: a Button
    // here (editable tabs) and an empty spacer (fixed-name tabs) synthesize
    // different baselines, which would seat the two kinds of label at
    // different heights in the tab. Center on the line instead.
    vertical-align: middle;
  `,
  // The two action icons reserve their width so the name never shifts. Their
  // visibility is set inline (the selected tab and a hovered label show
  // both): an ancestor selector from here cannot reach the tab element
  // reliably, so the hover is tracked in React instead.
  icon: css`
    .lb-group-tab-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      // The icon Button's box (antd small), so an empty spacer with this
      // class takes exactly the room the Button would.
      width: 24px;
      height: 24px;
      font-size: 10px;
      border-radius: 2px;
      color: var(--ant-color-text-tertiary);
      opacity: 0;
      transition:
        opacity 0.2s,
        color 0.2s,
        background-color 0.2s;
      flex: none;
    }

    .lb-group-tab-icon:hover,
    .lb-group-tab-icon:focus-visible {
      color: var(--ant-color-primary);
      background-color: var(--ant-color-primary-bg);
    }

    .lb-group-tab-icon.lb-group-tab-remove:hover,
    .lb-group-tab-icon.lb-group-tab-remove:focus-visible {
      color: var(--ant-color-error);
      background-color: var(--ant-color-error-bg);
    }
  `,
  // The rename input: compact, the tab's own row height.
  input: css`
    width: 120px;
  `
}));

interface EditableTabLabelProps {
  value: string;
  // Shown in place of an empty name; the placeholder is a form row until
  // it is named.
  placeholder: string;
  // Marks a tab whose group breaks a rule: an "(!)" follows the name, the
  // name itself keeps its normal color. `errorTitle` is the rule's message,
  // shown on hover.
  invalid: boolean;
  errorTitle?: string;
  // The tab is the selected one: its action icons are shown (inline style,
  // so it does not depend on a selector reaching outside this component).
  active?: boolean;
  // No rename: the label shows no edit icon (a fixed-name group).
  readOnly?: boolean;
  onRename: (value: string) => void;
  // Removes the group from the tab's close icon; omitted for tabs that
  // cannot be removed.
  onRemove?: () => void;
  editTitle: string;
  removeTitle: string;
}

// A tab label: an edit icon, the name, an "(!)" when invalid, a close icon.
// The edit icon turns the name into an input; Enter or blur commits the
// trimmed draft, Escape discards it. Not a form field: the parent owns the
// value and reports it up, like every other row editor here. Both icons
// stop the click so the tab does not switch or close underneath them.
const EditableTabLabel = ({
  value,
  placeholder,
  invalid,
  errorTitle,
  active = false,
  readOnly = false,
  onRename,
  onRemove,
  editTitle,
  removeTitle
}: EditableTabLabelProps) => {
  const { styles } = useStyles();
  const [editing, setEditing] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<React.ElementRef<typeof Input>>(null);
  // Whether the rename input ever held focus. The input mounts inside the
  // click that opened it (React flushes discrete-event updates at once), and
  // the browser's own focus handling for that click can then drop focus back
  // to the body -- a blur that must not be mistaken for "done editing".
  const focused = useRef(false);

  useEffect(() => {
    if (!editing) {
      setDraft(value);
      return;
    }
    // Focus on the next tick, after the opening click has fully settled.
    focused.current = false;
    const timer = setTimeout(() => inputRef.current?.focus(), 0);
    return () => clearTimeout(timer);
  }, [value, editing]);

  const commit = () => {
    if (!focused.current) {
      return;
    }
    setEditing(false);
    const next = draft.trim();
    if (next !== value) {
      onRename(next);
    }
  };

  const cancel = () => {
    setEditing(false);
    setDraft(value);
  };

  const iconsVisible = active || editing || hovered;
  const iconStyle = { opacity: iconsVisible ? 1 : undefined };

  return (
    <span
      className={`${styles.label} ${styles.icon}`}
      onClick={(e) => editing && e.stopPropagation()}
      // Focus events bubble (focusin). Reaching the tab button they make
      // rc-tabs treat the entry as keyboard navigation and refocus the tab
      // itself -- which blurs the rename input the instant it opens. Focus
      // inside this label stays here.
      onFocus={(e) => e.stopPropagation()}
      onBlur={(e) => e.stopPropagation()}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {!readOnly &&
        (editing ? (
          // Stop the click from reaching the tab, which would steal focus.
          <Input
            ref={inputRef}
            className={styles.input}
            size="small"
            value={draft}
            onFocus={() => {
              focused.current = true;
            }}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onPressEnter={commit}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === 'Escape') {
                cancel();
              }
            }}
          />
        ) : (
          <>
            <Tooltip title={editTitle}>
              <Button
                type="text"
                size="small"
                className="lb-group-tab-icon"
                style={iconStyle}
                aria-label={editTitle}
                icon={<EditOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  setDraft(value);
                  setEditing(true);
                }}
              />
            </Tooltip>
            <span>
              {value || (
                <span style={{ color: 'var(--ant-color-text-tertiary)' }}>
                  {placeholder}
                </span>
              )}
            </span>
            {invalid && (
              <Tooltip title={errorTitle}>
                <ExclamationCircleFilled
                  style={{
                    marginInlineStart: 4,
                    color: 'var(--ant-color-error)'
                  }}
                />
              </Tooltip>
            )}
          </>
        ))}
      {readOnly && (
        <>
          {/* The edit icon's slot, empty: a fixed-name group cannot be
              renamed, but its name lines up with the other tabs'. */}
          <span className="lb-group-tab-icon" aria-hidden />
          <span>
            {value || (
              <span style={{ color: 'var(--ant-color-text-tertiary)' }}>
                {placeholder}
              </span>
            )}
          </span>
        </>
      )}
      {onRemove && (
        <Tooltip title={removeTitle}>
          <Button
            type="text"
            size="small"
            className="lb-group-tab-icon lb-group-tab-remove"
            style={iconStyle}
            aria-label={removeTitle}
            icon={<CloseOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
          />
        </Tooltip>
      )}
    </span>
  );
};

export default EditableTabLabel;

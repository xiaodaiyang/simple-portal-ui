import { useId, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../utils';
import { SpIcon } from './SpIcon';

export interface SpAccordionItem {
  title: string;
  content: ReactNode;
}

export interface SpAccordionProps {
  items: SpAccordionItem[];
  single?: boolean;
  modelValue?: number[] | number;
  defaultValue?: number[] | number;
  onChange?: (openIndexes: number[]) => void;
  className?: string;
  style?: CSSProperties;
}

function toIndexArray(value: number[] | number | undefined): number[] {
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
}

export function SpAccordion({
  items,
  single = false,
  modelValue,
  defaultValue,
  onChange,
  className,
  style
}: SpAccordionProps) {
  const controlled = modelValue !== undefined;
  const [internalValue, setInternalValue] = useState<number[]>(() =>
    toIndexArray(controlled ? modelValue : defaultValue)
  );
  const openIndexes = controlled ? toIndexArray(modelValue) : internalValue;
  const baseId = useId();

  const toggle = (index: number) => {
    const isOpen = openIndexes.includes(index);
    let next: number[];
    if (single) {
      next = isOpen ? [] : [index];
    } else if (isOpen) {
      next = openIndexes.filter((value) => value !== index);
    } else {
      next = [...openIndexes, index].sort((a, b) => a - b);
    }
    if (!controlled) setInternalValue(next);
    onChange?.(next);
  };

  return (
    <div className={cx('spui-accordion', className)} style={style}>
      {items.map((item, index) => {
        const isOpen = openIndexes.includes(index);
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div key={`${index}-${item.title}`} className={cx('spui-accordion__item', isOpen && 'is-open')}>
            <button
              id={triggerId}
              type="button"
              className="spui-accordion__trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(index)}
            >
              <span>{item.title}</span>
              <SpIcon name="chevron-down" size={20} />
            </button>
            <div
              id={panelId}
              className="spui-accordion__panel"
              role="region"
              aria-labelledby={triggerId}
            >
              <div>
                <div className="spui-accordion__content">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

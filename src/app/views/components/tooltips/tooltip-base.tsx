import { cloneElement, useId } from 'react';
import type { HTMLAttributes, ReactElement } from 'react';
import type { TooltipProps } from '@/app/views/components/tooltips/tooltip.types';

type TooltipTriggerAttributes = HTMLAttributes<HTMLElement> & {
  [key: `data-${string}`]: string | number | boolean | undefined;
};

/** Adds tooltip configuration to the trigger; the visible tooltip is created when opened. */
export function TooltipBase({
  children,
  content,
  placement = 'top',
  tone = 'default',
  delay = 0,
  duration = 150,
  followCursor,
  trigger = ['hover', 'focus'],
  interactive = false,
  contentClassName,
  className,
}: TooltipProps) {
  const templateId = useId();
  const isText = typeof content === 'string' || typeof content === 'number';
  const child = children as ReactElement<TooltipTriggerAttributes>;
  const triggerClassName = [child.props.className, className].filter(Boolean).join(' ');

  const element = cloneElement(child, {
    className: triggerClassName || undefined,
    'data-zolawork-tooltip': isText ? String(content) : '',
    'data-zolawork-tooltip-template': isText ? undefined : templateId,
    'data-zolawork-tooltip-placement': placement,
    'data-zolawork-tooltip-tone': tone,
    'data-zolawork-tooltip-delay': delay,
    'data-zolawork-tooltip-duration': duration,
    'data-zolawork-tooltip-cursor': followCursor,
    'data-zolawork-tooltip-trigger': Array.isArray(trigger) ? trigger.join(' ') : trigger,
    'data-zolawork-tooltip-interactive': interactive || undefined,
    'data-zolawork-tooltip-class': contentClassName || undefined,
  });

  return isText ? element : (
    <>
      {element}
      <template id={templateId}>{content}</template>
    </>
  );
}

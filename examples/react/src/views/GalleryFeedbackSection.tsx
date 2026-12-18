import { useState } from 'react';
import { SpAccordion, SpAlert, SpButton, SpCard, SpTag, useToast } from '@simple-portal-ui/react';
import type { SpAccordionItem, Tone } from '@simple-portal-ui/react';

const ALL_TONES: Tone[] = ['primary', 'success', 'warning', 'danger', 'neutral'];

const TONE_LABELS: Record<Tone, string> = {
  primary: 'Primary',
  success: 'Success',
  warning: 'Warning',
  danger: 'Danger',
  neutral: 'Neutral'
};

const ALERT_COPY: Record<Tone, string> = {
  primary: 'A new version of the workspace is available.',
  success: 'Your changes were saved successfully.',
  warning: 'Your trial ends in three days.',
  danger: 'Payment failed. Update your billing details.',
  neutral: 'Scheduled maintenance starts at 02:00 UTC.'
};

const FAQ_ITEMS: SpAccordionItem[] = [
  {
    title: 'What is Simple Portal UI?',
    content:
      'A shared design system with one stylesheet and framework bindings for vanilla HTML, React, Vue and Svelte.'
  },
  {
    title: 'How do I switch themes?',
    content:
      'Set data-spui-theme="dark" on the html element. Every token resolves through CSS custom properties, so components adapt automatically.'
  },
  {
    title: 'Can it be rendered on the server?',
    content:
      'Yes. Components avoid browser globals during render and only create portals or attach listeners after mount.'
  }
];

interface GalleryTag {
  id: number;
  label: string;
  tone: Tone;
}

const INITIAL_TAGS: GalleryTag[] = [
  { id: 1, label: 'Paid', tone: 'success' },
  { id: 2, label: 'Priority', tone: 'warning' },
  { id: 3, label: 'Wholesale', tone: 'primary' },
  { id: 4, label: 'Fragile', tone: 'danger' }
];

export function GalleryFeedbackSection() {
  const { toast } = useToast();
  const [visibleAlerts, setVisibleAlerts] = useState<Tone[]>(ALL_TONES);
  const [alertKey, setAlertKey] = useState(0);
  const [openFaq, setOpenFaq] = useState<number[]>([0]);
  const [tags, setTags] = useState<GalleryTag[]>(INITIAL_TAGS);

  const dismissAlert = (tone: Tone) => {
    setVisibleAlerts((previous) => previous.filter((item) => item !== tone));
  };

  const restoreAlerts = () => {
    setVisibleAlerts(ALL_TONES);
    setAlertKey((key) => key + 1);
  };

  const removeTag = (id: number) => {
    const tag = tags.find((item) => item.id === id);
    setTags((previous) => previous.filter((item) => item.id !== id));
    if (tag) toast(`Tag "${tag.label}" removed.`, { type: 'neutral' });
  };

  const restoreTags = () => setTags(INITIAL_TAGS);

  const openTitle = openFaq.length > 0 ? (FAQ_ITEMS[openFaq[0] ?? 0]?.title ?? 'None') : 'None';

  return (
    <div className="spui-stack">
      <SpCard
        id="gallery-feedback"
        className="app-section"
        title="Alerts"
        subtitle="Dismissible status banners in every tone."
        header={
          visibleAlerts.length < ALL_TONES.length ? (
            <SpButton variant="white" size="sm" icon="refresh" onClick={restoreAlerts}>
              Restore alerts
            </SpButton>
          ) : undefined
        }
      >
        <div className="demo-stack">
          {visibleAlerts.map((tone) => (
            <SpAlert
              key={`${alertKey}-${tone}`}
              tone={tone}
              light
              dismissible
              closeLabel={`Dismiss ${TONE_LABELS[tone].toLowerCase()} alert`}
              onDismiss={() => dismissAlert(tone)}
            >
              <strong>{TONE_LABELS[tone]} notification.</strong> {ALERT_COPY[tone]}
            </SpAlert>
          ))}
          {visibleAlerts.length === 0 && (
            <p className="spui-text-muted">
              All alerts dismissed. Use Restore alerts to bring them back.
            </p>
          )}
        </div>
      </SpCard>

      <div className="demo-grid">
        <SpCard title="Accordion" subtitle="Single-open mode with controlled state.">
          <SpAccordion items={FAQ_ITEMS} single modelValue={openFaq} onChange={setOpenFaq} />
          <p className="spui-text-muted spui-mt-4">
            Open panel: <span className="spui-fw-500 spui-text-heading">{openTitle}</span>
          </p>
        </SpCard>

        <SpCard
          title="Tags"
          subtitle="Closable tags with tone and size variants."
          header={
            tags.length === 0 ? (
              <SpButton variant="white" size="sm" icon="refresh" onClick={restoreTags}>
                Restore tags
              </SpButton>
            ) : undefined
          }
        >
          {tags.length > 0 ? (
            <div className="demo-row">
              {tags.map((tag) => (
                <SpTag
                  key={tag.id}
                  tone={tag.tone}
                  size="lg"
                  closable
                  closeLabel={`Remove ${tag.label}`}
                  onClose={() => removeTag(tag.id)}
                >
                  {tag.label}
                </SpTag>
              ))}
              <SpTag size="md">Medium</SpTag>
              <SpTag size="sm">Small</SpTag>
            </div>
          ) : (
            <p className="spui-text-muted">
              All tags removed. Use Restore tags to add them back.
            </p>
          )}
        </SpCard>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { SpButton, SpCard, SpTabs, useToast } from '@simple-portal-ui/react';
import type { SpTabItem } from '@simple-portal-ui/react';
import type { Theme } from '../theme';
import { GalleryFormsSection } from './GalleryFormsSection';
import { GalleryFeedbackSection } from './GalleryFeedbackSection';
import { GalleryDataSection } from './GalleryDataSection';

export interface GalleryViewProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const PILL_TABS: SpTabItem[] = [
  { label: 'Overview', value: 'overview' },
  { label: 'Activity', value: 'activity' },
  { label: 'Billing', value: 'billing' }
];

const LOADING_DELAY = 1400;

export function GalleryView({ theme, onToggleTheme }: GalleryViewProps) {
  const { toast } = useToast();
  const [pillTab, setPillTab] = useState('overview');
  const [loadingButton, setLoadingButton] = useState(false);
  const loadingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (loadingTimer.current !== null) clearTimeout(loadingTimer.current);
    },
    []
  );

  const handleLoadingDemo = () => {
    if (loadingButton) return;
    setLoadingButton(true);
    loadingTimer.current = setTimeout(() => {
      loadingTimer.current = null;
      setLoadingButton(false);
      toast('Background task finished.', { type: 'success' });
    }, LOADING_DELAY);
  };

  return (
    <>
      <header className="spui-page-header">
        <div>
          <h1 className="spui-page-title">Component gallery</h1>
          <p className="spui-text-muted spui-mt-2">
            Every exported React component rendered live on the shared design tokens.
          </p>
        </div>
        <div className="spui-page-actions">
          <SpButton
            variant="white"
            size="md"
            icon={theme === 'dark' ? 'sun' : 'moon'}
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </SpButton>
        </div>
      </header>

      <div className="spui-stack">
        <SpCard
          id="gallery-buttons"
          className="app-section"
          title="Buttons"
          subtitle="Variants, sizes, icons, loading and disabled states."
        >
          <div className="demo-stack">
            <div>
              <div className="demo-label">Variants</div>
              <div className="demo-row">
                <SpButton>Primary</SpButton>
                <SpButton variant="secondary">Secondary</SpButton>
                <SpButton variant="white">White</SpButton>
                <SpButton variant="destructive">Destructive</SpButton>
                <SpButton variant="destructive-secondary">Destructive secondary</SpButton>
                <SpButton variant="ghost">Ghost</SpButton>
                <SpButton variant="link">Link</SpButton>
              </div>
            </div>

            <div>
              <div className="demo-label">Sizes</div>
              <div className="demo-row">
                <SpButton size="lg">Large</SpButton>
                <SpButton size="md">Medium</SpButton>
                <SpButton size="sm">Small</SpButton>
              </div>
            </div>

            <div>
              <div className="demo-label">Icons, loading and disabled</div>
              <div className="demo-row">
                <SpButton size="md" icon="plus">
                  Create order
                </SpButton>
                <SpButton size="md" variant="secondary" icon="download">
                  Export
                </SpButton>
                <SpButton size="md" variant="white" icon="edit" iconOnly aria-label="Edit item" />
                <SpButton size="md" variant="ghost" icon="trash" iconOnly aria-label="Delete item" />
                <SpButton
                  size="md"
                  icon="refresh"
                  loading={loadingButton}
                  onClick={handleLoadingDemo}
                >
                  {loadingButton ? 'Saving...' : 'Run loading demo'}
                </SpButton>
                <SpButton size="md" variant="secondary" disabled>
                  Disabled
                </SpButton>
              </div>
            </div>

            <div>
              <div className="demo-label">Block button and pill tabs</div>
              <div className="demo-grid">
                <SpButton variant="secondary" block icon="upload">
                  Upload files
                </SpButton>
                <div>
                  <SpTabs
                    pills
                    items={PILL_TABS}
                    value={pillTab}
                    onChange={setPillTab}
                    ariaLabel="Billing sections"
                  />
                  <p className="spui-text-muted spui-mt-2">
                    Active tab:{' '}
                    <span className="spui-fw-500 spui-text-heading">{pillTab}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SpCard>

        <GalleryFormsSection />
        <GalleryFeedbackSection />
        <GalleryDataSection />
      </div>
    </>
  );
}

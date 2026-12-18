import { useState } from 'react';
import {
  SpAvatar,
  SpBadge,
  SpButton,
  SpCard,
  SpInput,
  SpPagination,
  SpProgress,
  SpRating,
  SpRing
} from '@simple-portal-ui/react';
import type { AvatarSize, AvatarTone, ProgressTone, Tone } from '@simple-portal-ui/react';

const AVATAR_STACK: Array<{ name: string; size: AvatarSize; tone: AvatarTone }> = [
  { name: 'Jessica Smith', size: 24, tone: 'blue' },
  { name: 'Andrew Brown', size: 36, tone: 'green' },
  { name: 'Kevin Miller', size: 48, tone: 'purple' },
  { name: 'Olivia Martinez', size: 72, tone: 'yellow' },
  { name: 'Arthur Clark', size: 96, tone: 'cyan' }
];

const AVATAR_TONE_SAMPLE: Array<{ tone: AvatarTone; name: string }> = [
  { tone: 'blue', name: 'Jessica Smith' },
  { tone: 'grey', name: 'Andrew Brown' },
  { tone: 'green', name: 'Kevin Miller' },
  { tone: 'red', name: 'Olivia Martinez' },
  { tone: 'yellow', name: 'Arthur Clark' },
  { tone: 'purple', name: "X'eriya Ponald" },
  { tone: 'cyan', name: 'Sophia Davis' }
];

const BADGE_SAMPLES: Array<{ tone: Tone; label: string }> = [
  { tone: 'primary', label: 'Shipped' },
  { tone: 'success', label: 'Paid' },
  { tone: 'warning', label: 'Pending' },
  { tone: 'danger', label: 'Failed' },
  { tone: 'neutral', label: 'Draft' }
];

const PROGRESS_TONES: ProgressTone[] = ['primary', 'success', 'warning', 'danger', 'grey'];

function toneForValue(value: number): ProgressTone {
  if (value < 34) return 'danger';
  if (value < 67) return 'warning';
  return 'success';
}

export function GalleryDataSection() {
  const [rating, setRating] = useState(4);
  const [progress, setProgress] = useState(65);
  const [galleryPage, setGalleryPage] = useState(3);
  const [shortPage, setShortPage] = useState(2);
  const progressTone = toneForValue(progress);

  return (
    <div className="spui-stack">
      <SpCard
        id="gallery-data"
        className="app-section"
        title="Rating and progress"
        subtitle="Interactive inputs driving linear and circular progress indicators."
      >
        <div className="demo-grid">
          <div className="demo-stack">
            <div>
              <div className="demo-label">Interactive rating</div>
              <SpRating value={rating} onChange={setRating} />
              <p className="spui-text-muted spui-mt-2">
                Rating: <span className="spui-fw-500 spui-text-heading">{rating} / 5</span>
              </p>
            </div>
            <div>
              <div className="demo-label">Read-only with half star</div>
              <SpRating value={3.5} readonly />
            </div>
            <div>
              <div className="demo-label">Small size</div>
              <SpRating value={rating} onChange={setRating} size="sm" />
            </div>
          </div>

          <div className="demo-stack">
            <div>
              <div className="demo-label">Range input drives progress</div>
              <SpInput
                label="Completion"
                type="range"
                min="0"
                max="100"
                step="1"
                value={progress}
                onChange={(event) => setProgress(Number(event.target.value))}
                hint={`${progress}% complete`}
              />
            </div>
            <div className="demo-stack demo-stack--tight">
              <SpProgress value={progress} tone={progressTone} ariaLabel="Completion progress" />
              <SpProgress
                value={progress}
                tone={progressTone}
                size="sm"
                ariaLabel="Completion progress, small"
              />
            </div>
            <div>
              <div className="demo-label">All tones</div>
              <div className="demo-stack demo-stack--tight">
                {PROGRESS_TONES.map((tone) => (
                  <SpProgress
                    key={tone}
                    value={65}
                    tone={tone}
                    ariaLabel={`${tone} progress example`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="demo-stack demo-items-center">
            <SpRing value={progress} tone={progressTone} label={`${progress}%`} />
            <SpRing value={progress} tone={progressTone} size={72} />
            <div className="demo-row" style={{ justifyContent: 'center' }}>
              <SpRing value={25} tone="danger" size={72} />
              <SpRing value={60} tone="warning" size={72} />
              <SpRing value={90} tone="success" size={72} />
            </div>
          </div>
        </div>
      </SpCard>

      <SpCard title="Pagination" subtitle="Long ranges collapse around the current page.">
        <div className="demo-stack">
          <div>
            <div className="demo-label">Twelve pages</div>
            <SpPagination
              page={galleryPage}
              pageCount={12}
              onChange={setGalleryPage}
              ariaLabel="Gallery pagination"
            />
            <p className="spui-text-muted spui-mt-2">
              Current page:{' '}
              <span className="spui-fw-500 spui-text-heading">{galleryPage} of 12</span>
            </p>
          </div>
          <div>
            <div className="demo-label">Short range</div>
            <SpPagination
              page={shortPage}
              pageCount={5}
              onChange={setShortPage}
              ariaLabel="Short pagination"
            />
          </div>
        </div>
      </SpCard>

      <div className="demo-grid">
        <SpCard title="Avatars" subtitle="Initials, tones, sizes and icon fallbacks.">
          <div className="demo-stack">
            <div>
              <div className="demo-label">Sizes</div>
              <div className="demo-row">
                {AVATAR_STACK.map((item) => (
                  <SpAvatar
                    key={`${item.name}-${item.size}`}
                    name={item.name}
                    size={item.size}
                    tone={item.tone}
                  />
                ))}
              </div>
            </div>
            <div>
              <div className="demo-label">Tones</div>
              <div className="demo-row">
                {AVATAR_TONE_SAMPLE.map((item) => (
                  <SpAvatar key={item.tone} name={item.name} size={36} tone={item.tone} />
                ))}
              </div>
            </div>
            <div>
              <div className="demo-label">Icon avatars</div>
              <div className="demo-row">
                <SpAvatar icon="user" size={48} tone="blue" />
                <SpAvatar icon="shopping-bag" size={48} tone="green" />
                <SpAvatar icon="rocket" size={48} tone="purple" />
                <SpAvatar icon="shield" size={48} tone="yellow" />
              </div>
            </div>
          </div>
        </SpCard>

        <SpCard title="Badges" subtitle="Tones, solid fills, status dots and sizes.">
          <div className="demo-stack">
            <div>
              <div className="demo-label">Tones</div>
              <div className="demo-row">
                {BADGE_SAMPLES.map((item) => (
                  <SpBadge key={item.tone} tone={item.tone}>
                    {item.label}
                  </SpBadge>
                ))}
              </div>
            </div>
            <div>
              <div className="demo-label">With status dot</div>
              <div className="demo-row">
                {BADGE_SAMPLES.map((item) => (
                  <SpBadge key={item.tone} tone={item.tone} dot>
                    {item.label}
                  </SpBadge>
                ))}
              </div>
            </div>
            <div>
              <div className="demo-label">Solid</div>
              <div className="demo-row">
                {BADGE_SAMPLES.map((item) => (
                  <SpBadge key={item.tone} tone={item.tone} solid>
                    {item.label}
                  </SpBadge>
                ))}
              </div>
            </div>
            <div>
              <div className="demo-label">Medium size</div>
              <div className="demo-row">
                {BADGE_SAMPLES.map((item) => (
                  <SpBadge key={item.tone} tone={item.tone} size="md" dot>
                    {item.label}
                  </SpBadge>
                ))}
              </div>
            </div>
          </div>
        </SpCard>
      </div>

      <SpCard>
        <h2 className="spui-card__title">Card variants</h2>
        <p className="spui-card__subtitle spui-mb-6">
          Flat, bordered, elevated and padded surfaces.
        </p>
        <div className="demo-grid">
          <SpCard flat pad="sm">
            <div className="spui-card__title spui-mb-2">Flat</div>
            <p className="spui-text-muted">
              No shadow. Useful for dense layouts and nested surfaces.
            </p>
          </SpCard>
          <SpCard bordered pad="sm">
            <div className="spui-card__title spui-mb-2">Bordered</div>
            <p className="spui-text-muted">A hairline border with no elevation.</p>
          </SpCard>
          <SpCard borderedShadow pad="sm">
            <div className="spui-card__title spui-mb-2">Bordered shadow</div>
            <p className="spui-text-muted">Border and soft card shadow combined.</p>
          </SpCard>
          <SpCard
            pad="sm"
            title="Header action"
            subtitle="Small padding"
            header={
              <SpButton variant="white" size="sm" icon="plus">
                Add
              </SpButton>
            }
          >
            <p className="spui-text-muted">
              Pass any node through the header prop for actions or filters.
            </p>
          </SpCard>
          <SpCard pad="lg" title="Large padding">
            <p className="spui-text-muted">
              Generous spacing for feature, pricing or upgrade panels.
            </p>
          </SpCard>
          <SpCard pad="md" title="Medium padding">
            <p className="spui-text-muted">
              The default surface used across the order workspace.
            </p>
          </SpCard>
        </div>
      </SpCard>
    </div>
  );
}

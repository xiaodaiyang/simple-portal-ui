<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import {
  SpAccordion,
  SpAlert,
  SpAvatar,
  SpBadge,
  SpButton,
  SpCard,
  SpCheckbox,
  SpInput,
  SpPagination,
  SpProgress,
  SpRadio,
  SpRating,
  SpRing,
  SpSegmented,
  SpSelect,
  SpSwitch,
  SpTabs,
  SpTag,
  useToast
} from '@simple-portal-ui/vue';
import type { SpAvatarTone, SpProgressTone, SpTone } from '@simple-portal-ui/vue';
import { useTheme } from '../composables/useTheme';

const emit = defineEmits<{ back: [] }>();

const { toast } = useToast();
const { theme, toggle: toggleTheme } = useTheme();

/* ---- Buttons -------------------------------------------------------------- */
const saving = ref(false);

function runLoadingDemo(): void {
  if (saving.value) return;
  saving.value = true;
  window.setTimeout(() => {
    saving.value = false;
    toast('Changes saved', { type: 'success' });
  }, 1400);
}

/* ---- Inputs --------------------------------------------------------------- */
const inputDefault = ref('Jessica Smith');
const inputIcon = ref('');
const inputSuccess = ref('jessica@example.com');
const inputError = ref('not-an-email');
const inputDisabled = ref('Locked value');
const inputSmall = ref('ORD-7841');

/* ---- Select, segmented, tabs ---------------------------------------------- */
const status = ref('Pending');
const statusOptions = ['Paid', 'Pending', 'Shipped', 'Failed'];
const segmentedValue = ref('Week');
const segmentedItems = [
  { label: 'Day', value: 'Day' },
  { label: 'Week', value: 'Week' },
  { label: 'Month', value: 'Month' }
];
const pillTab = ref('overview');
const pillTabItems = [
  { label: 'Overview', value: 'overview', icon: 'home' },
  { label: 'Activity', value: 'activity', icon: 'zap' },
  { label: 'Billing', value: 'billing', icon: 'credit-card' }
];

/* ---- Checkbox, radio, switch --------------------------------------------- */
const addons = reactive({ giftWrap: true, insurance: false, priority: false });
type AddonKey = keyof typeof addons;
const addonKeys: AddonKey[] = ['giftWrap', 'insurance', 'priority'];
const addonLabels: Record<AddonKey, string> = {
  giftWrap: 'Gift wrap',
  insurance: 'Shipping insurance',
  priority: 'Priority delivery'
};
const addonsSelected = computed(() => addonKeys.filter((key) => addons[key]).length);
const allAddons = computed<boolean>({
  get: () => addonsSelected.value === addonKeys.length,
  set: (checked: boolean) => {
    addonKeys.forEach((key) => {
      addons[key] = checked;
    });
  }
});
const someAddons = computed(() => addonsSelected.value > 0 && addonsSelected.value < addonKeys.length);

const plan = ref('growth');
const plans = [
  { label: 'Starter', value: 'starter' },
  { label: 'Growth', value: 'growth' },
  { label: 'Enterprise', value: 'enterprise' }
];

const notifEmail = ref(true);
const notifPush = ref(false);
const notifSms = ref(true);
const notifLocked = ref(true);

/* ---- Rating, progress, ring ----------------------------------------------- */
const rating = ref(4);
const progress = ref<string | number>(68);
const progressValue = computed(() => {
  const numeric = Number(progress.value);
  if (!Number.isFinite(numeric)) return 0;
  return Math.min(100, Math.max(0, Math.round(numeric)));
});
const progressTone = computed<SpProgressTone>(() =>
  progressValue.value >= 80 ? 'success' : progressValue.value >= 40 ? 'primary' : 'warning'
);

/* ---- Tags ----------------------------------------------------------------- */
interface GalleryTag {
  id: number;
  label: string;
  tone: SpTone;
}

let tagSeq = 0;
const defaultTags: GalleryTag[] = [
  { id: ++tagSeq, label: 'Paid', tone: 'success' },
  { id: ++tagSeq, label: 'Priority', tone: 'warning' },
  { id: ++tagSeq, label: 'Wholesale', tone: 'primary' },
  { id: ++tagSeq, label: 'Archived', tone: 'danger' }
];
const tags = ref<GalleryTag[]>(defaultTags.map((tag) => ({ ...tag })));
const newTag = ref('');

function removeTag(id: number): void {
  tags.value = tags.value.filter((tag) => tag.id !== id);
}

function addTag(): void {
  const label = newTag.value.trim();
  if (!label) {
    toast('Type a tag name first', { type: 'warning' });
    return;
  }
  tags.value = [...tags.value, { id: ++tagSeq, label, tone: 'neutral' }];
  newTag.value = '';
}

function resetTags(): void {
  tags.value = defaultTags.map((tag) => ({ ...tag }));
}

/* ---- Alerts --------------------------------------------------------------- */
const alerts = reactive({ primary: true, success: true, warning: true, danger: true });

function resetAlerts(): void {
  alerts.primary = true;
  alerts.success = true;
  alerts.warning = true;
  alerts.danger = true;
}

/* ---- Accordion ------------------------------------------------------------ */
const faqItems = [
  {
    title: 'Do I need a build step to use Simple Portal UI?',
    content:
      'No. The vanilla kit ships plain CSS and JavaScript. The Vue binding is an optional package built on the same stylesheet and design tokens.'
  },
  {
    title: 'Can I customise the colours and spacing?',
    content:
      'Override any --spui-* custom property on :root or scope the overrides to a container. Every component reads from the same token set.'
  },
  {
    title: 'Does the library support dark mode?',
    content:
      'Set data-spui-theme="dark" on the html element to switch to the built-in dark palette. The button above toggles it for this page.'
  }
];

/* ---- Avatars & badges ----------------------------------------------------- */
const avatarTones: SpAvatarTone[] = ['blue', 'grey', 'green', 'red', 'yellow', 'purple', 'cyan'];
const avatarSizes = [24, 36, 48, 72] as const;
const badgeTones: SpTone[] = ['primary', 'success', 'warning', 'danger', 'neutral'];

/* ---- Pagination ----------------------------------------------------------- */
const galleryPage = ref(4);
const galleryPageCount = ref(12);

/* ---- Toasts --------------------------------------------------------------- */
const toastMessages: Record<'success' | 'warning' | 'danger' | 'neutral', string> = {
  success: 'Changes saved successfully',
  warning: 'Your session expires in 5 minutes',
  danger: 'Payment could not be processed',
  neutral: 'Draft restored from yesterday'
};

function showToast(type: 'success' | 'warning' | 'danger' | 'neutral'): void {
  toast(toastMessages[type], { type });
}
</script>

<template>
  <div class="spui-stack">
    <header class="spui-page-header">
      <div>
        <h1 class="spui-page-title">Component Gallery</h1>
        <p class="page-subtitle">Every component exported by @simple-portal-ui/vue, live and interactive.</p>
      </div>
      <div class="spui-page-actions">
        <SpButton
          variant="white"
          size="md"
          :icon="theme === 'dark' ? 'sun' : 'moon'"
          :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="toggleTheme"
        >
          {{ theme === 'dark' ? 'Light' : 'Dark' }}
        </SpButton>
        <SpButton variant="white" size="md" icon="arrow-left" @click="emit('back')">Back to Orders</SpButton>
      </div>
    </header>

    <div class="gallery-grid">
      <!-- Buttons -->
      <SpCard class="gallery-wide" title="Buttons" subtitle="Variants, sizes, icons, loading and disabled states">
        <div class="gallery-section">
          <div>
            <div class="demo-label">Variants</div>
            <div class="demo-row">
              <SpButton @click="showToast('success')">Primary</SpButton>
              <SpButton variant="secondary" @click="showToast('success')">Secondary</SpButton>
              <SpButton variant="white" @click="showToast('success')">White</SpButton>
              <SpButton variant="destructive" @click="showToast('danger')">Destructive</SpButton>
              <SpButton variant="destructive-secondary" @click="showToast('danger')">Destructive secondary</SpButton>
              <SpButton variant="ghost" @click="showToast('neutral')">Ghost</SpButton>
              <SpButton variant="link" @click="showToast('neutral')">Link</SpButton>
            </div>
          </div>
          <div>
            <div class="demo-label">Sizes and composition</div>
            <div class="demo-row">
              <SpButton size="md" icon="plus">Medium</SpButton>
              <SpButton size="sm" icon="plus">Small</SpButton>
              <SpButton variant="white" size="md" icon-only icon="settings-sliders" aria-label="Open settings" />
              <SpButton variant="secondary" size="md" icon="refresh" @click="toast('List refreshed', { type: 'neutral', icon: 'refresh' })">
                Refresh
              </SpButton>
              <SpButton variant="white" size="md" disabled>Disabled</SpButton>
            </div>
          </div>
          <div>
            <div class="demo-label">Loading and block</div>
            <div class="demo-row">
              <SpButton :loading="saving" icon="save" @click="runLoadingDemo">
                {{ saving ? 'Saving...' : 'Save changes' }}
              </SpButton>
              <div class="demo-block">
                <SpButton variant="secondary" block icon="shopping-bag" @click="showToast('success')">Block button</SpButton>
              </div>
            </div>
          </div>
        </div>
      </SpCard>

      <!-- Inputs -->
      <SpCard title="Inputs" subtitle="Labels, hints, validation states and leading icons">
        <div class="demo-grid">
          <SpInput v-model="inputDefault" label="Customer name" hint="Use the full name on the order." />
          <SpInput v-model="inputIcon" label="Search" icon="search" placeholder="Try Men Grey Hoodie" hint="Filters by product or order ID." />
          <SpInput v-model="inputSuccess" label="Email" type="email" success hint="Looks good." />
          <SpInput v-model="inputError" label="Email" type="email" error="Enter a valid email address." />
          <SpInput v-model="inputDisabled" label="Order reference" disabled />
          <SpInput v-model="inputSmall" label="Compact input" size="sm" />
        </div>
      </SpCard>

      <!-- Select, segmented, tabs -->
      <SpCard title="Select, segmented and tabs" subtitle="Custom dropdown, segmented control and pill tabs">
        <div class="gallery-section">
          <div class="demo-block">
            <SpSelect v-model="status" label="Order status" :options="statusOptions" />
            <p class="demo-readout">Selected status: <strong>{{ status }}</strong></p>
          </div>
          <div>
            <div class="demo-label">Segmented control</div>
            <SpSegmented v-model="segmentedValue" :items="segmentedItems" />
            <p class="demo-readout">Range: <strong>{{ segmentedValue }}</strong></p>
          </div>
          <div>
            <div class="demo-label">Pill tabs</div>
            <SpTabs v-model="pillTab" :items="pillTabItems" pills />
            <p class="demo-readout">Active tab: <strong>{{ pillTab }}</strong></p>
          </div>
        </div>
      </SpCard>

      <!-- Selection controls -->
      <SpCard title="Checkbox, radio and switch" subtitle="Indeterminate, grouped radios and switch sizes">
        <div class="gallery-section">
          <div>
            <div class="demo-label">Add-ons (select all with indeterminate state)</div>
            <div class="demo-col">
              <SpCheckbox v-model="allAddons" :indeterminate="someAddons" label="All add-ons" />
              <SpCheckbox v-for="key in addonKeys" :key="key" v-model="addons[key]" :label="addonLabels[key]" />
              <span class="demo-readout">{{ addonsSelected }} of {{ addonKeys.length }} add-ons selected</span>
            </div>
          </div>
          <div>
            <div class="demo-label">Plan</div>
            <div class="demo-row">
              <SpRadio v-for="item in plans" :key="item.value" v-model="plan" name="gallery-plan" :value="item.value" :label="item.label" />
            </div>
            <span class="demo-readout">Selected plan: <strong>{{ plan }}</strong></span>
          </div>
          <div>
            <div class="demo-label">Switches</div>
            <div class="demo-row">
              <SpSwitch v-model="notifEmail" label="Email" />
              <SpSwitch v-model="notifPush" size="lg" label="Push" />
              <SpSwitch v-model="notifSms" size="sm" label="SMS" />
              <SpSwitch v-model="notifLocked" disabled label="Locked" />
            </div>
          </div>
        </div>
      </SpCard>

      <!-- Rating and progress -->
      <SpCard class="gallery-wide" title="Rating, progress and ring" subtitle="Interactive stars and slider-driven progress indicators">
        <div class="gallery-section">
          <div class="demo-row">
            <div>
              <div class="demo-label">Clickable rating</div>
              <SpRating v-model="rating" />
            </div>
            <div>
              <div class="demo-label">Read only (half star)</div>
              <SpRating :value="3.5" readonly />
            </div>
            <span class="demo-readout">Rating: <strong>{{ rating }} / 5</strong></span>
          </div>
          <div class="demo-grid">
            <SpInput v-model="progress" class="range-field" type="range" label="Progress value" />
            <div>
              <div class="demo-label">Linear progress</div>
              <SpProgress :value="progressValue" :tone="progressTone" />
              <p class="demo-readout">Value: <strong>{{ progressValue }}%</strong></p>
            </div>
          </div>
          <div class="ring-row">
            <SpRing :value="progressValue" :tone="progressTone" />
            <SpRing :value="progressValue" :tone="progressTone" :size="64" />
            <SpRing :value="82" tone="success" :label="'82%'" />
            <SpRing :value="48" tone="warning" :label="'48%'" />
            <SpRing :value="24" tone="danger" :label="'24%'" />
            <SpRing :value="65" tone="grey" :label="'65%'" />
          </div>
        </div>
      </SpCard>

      <!-- Tags and alerts -->
      <SpCard title="Tags and alerts" subtitle="Closable tags, dismissible alerts and toast notifications">
        <div class="gallery-section">
          <div>
            <div class="demo-label">Closable tags</div>
            <div class="demo-row">
              <SpTag
                v-for="tag in tags"
                :key="tag.id"
                :tone="tag.tone"
                closable
                @close="removeTag(tag.id)"
              >
                {{ tag.label }}
              </SpTag>
              <span v-if="tags.length === 0" class="demo-readout">All tags removed</span>
            </div>
            <div class="demo-row" style="margin-top: 12px">
              <div class="demo-block">
                <SpInput v-model="newTag" placeholder="New tag name" aria-label="New tag name" @keydown.enter="addTag" />
              </div>
              <SpButton variant="secondary" size="sm" icon="plus" @click="addTag">Add tag</SpButton>
              <SpButton variant="ghost" size="sm" icon="refresh" @click="resetTags">Reset</SpButton>
            </div>
          </div>
          <div>
            <div class="demo-label">Alerts (light, dismissible)</div>
            <div class="demo-col">
              <SpAlert v-if="alerts.primary" tone="primary" light dismissible @dismiss="alerts.primary = false">
                A new report is available for download.
              </SpAlert>
              <SpAlert v-if="alerts.success" tone="success" light dismissible @dismiss="alerts.success = false">
                Order #ORD-7841 has been marked as paid.
              </SpAlert>
              <SpAlert v-if="alerts.warning" tone="warning" light dismissible @dismiss="alerts.warning = false">
                Three orders are waiting for payment confirmation.
              </SpAlert>
              <SpAlert v-if="alerts.danger" tone="danger" light dismissible @dismiss="alerts.danger = false">
                Payment for order #ORD-7834 failed. Retry from the order details.
              </SpAlert>
              <div v-if="!alerts.primary && !alerts.success && !alerts.warning && !alerts.danger">
                <SpButton variant="secondary" size="sm" icon="refresh" @click="resetAlerts">Restore alerts</SpButton>
              </div>
              <div v-else>
                <SpButton variant="ghost" size="sm" icon="refresh" @click="resetAlerts">Restore dismissed alerts</SpButton>
              </div>
            </div>
          </div>
          <div>
            <div class="demo-label">Toasts</div>
            <div class="demo-row">
              <SpButton variant="secondary" size="sm" @click="showToast('success')">Success</SpButton>
              <SpButton variant="secondary" size="sm" @click="showToast('warning')">Warning</SpButton>
              <SpButton variant="secondary" size="sm" @click="showToast('danger')">Danger</SpButton>
              <SpButton variant="secondary" size="sm" @click="showToast('neutral')">Neutral</SpButton>
            </div>
          </div>
        </div>
      </SpCard>

      <!-- Accordion -->
      <SpCard title="Accordion" subtitle="Single open panel with animated height">
        <SpAccordion :items="faqItems" single />
      </SpCard>

      <!-- Avatars and badges -->
      <SpCard title="Avatars and badges" subtitle="Initials, tones, sizes, icon fallback and status badges">
        <div class="gallery-section">
          <div>
            <div class="demo-label">Avatar sizes</div>
            <div class="demo-row">
              <SpAvatar v-for="size in avatarSizes" :key="size" name="Jessica Smith" :size="size" tone="purple" />
            </div>
          </div>
          <div>
            <div class="demo-label">Avatar tones and icon fallback</div>
            <div class="demo-row">
              <SpAvatar
                v-for="tone in avatarTones"
                :key="tone"
                :name="tone.charAt(0).toUpperCase() + tone.slice(1) + ' Team'"
                :size="48"
                :tone="tone"
              />
              <SpAvatar icon="users" :size="48" tone="cyan" />
              <span class="spui-avatar-stack">
                <SpAvatar name="Andrew Brown" :size="36" tone="blue" />
                <SpAvatar name="Kevin Miller" :size="36" tone="green" />
                <SpAvatar name="Sophia Davis" :size="36" tone="yellow" />
              </span>
            </div>
          </div>
          <div>
            <div class="demo-label">Badges</div>
            <div class="demo-row">
              <SpBadge v-for="tone in badgeTones" :key="tone" :tone="tone">{{ tone }}</SpBadge>
            </div>
            <div class="demo-row" style="margin-top: 10px">
              <SpBadge v-for="tone in badgeTones" :key="`solid-${tone}`" :tone="tone" solid>{{ tone }}</SpBadge>
              <SpBadge tone="success" dot>Paid</SpBadge>
              <SpBadge tone="neutral" dot>Pending</SpBadge>
              <SpBadge tone="danger" dot size="md">Failed</SpBadge>
              <SpBadge tone="primary" size="md">Shipped</SpBadge>
            </div>
          </div>
        </div>
      </SpCard>

      <!-- Pagination -->
      <SpCard title="Pagination" subtitle="Long page ranges collapse into ellipses">
        <div class="gallery-section">
          <SpPagination v-model:page="galleryPage" :page-count="galleryPageCount" />
          <span class="demo-readout">Page <strong>{{ galleryPage }}</strong> of <strong>{{ galleryPageCount }}</strong></span>
        </div>
      </SpCard>
    </div>

    <!-- Card variants -->
    <section aria-labelledby="card-variants-title">
      <h2 id="card-variants-title" class="gallery-heading">Card variants</h2>
      <div class="card-variants">
        <SpCard title="Default card" subtitle="Elevated surface with a soft shadow">
          <p>Default padding with a header, subtitle and an action slot.</p>
          <template #actions>
            <SpButton variant="link" @click="showToast('neutral')">Action</SpButton>
          </template>
        </SpCard>
        <SpCard title="Flat card" subtitle="No shadow" flat>
          <p>Use flat cards inside surfaces that already provide depth.</p>
        </SpCard>
        <SpCard title="Bordered card" subtitle="Outline only" bordered pad="sm">
          <p>Compact padding with a single pixel border and no shadow.</p>
        </SpCard>
        <SpCard title="Bordered shadow" subtitle="Border plus elevation" bordered-shadow pad="sm">
          <p>Combines the outline with the default elevation for dense layouts.</p>
        </SpCard>
      </div>
    </section>
  </div>
</template>

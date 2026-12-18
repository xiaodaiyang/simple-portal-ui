<script lang="ts">
  import {
    SpAccordion,
    SpAlert,
    SpAvatar,
    SpBadge,
    SpButton,
    SpCard,
    SpCheckbox,
    SpIcon,
    SpInput,
    SpModal,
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
    toast,
    type AccordionItem,
    type TagTone
  } from '@simple-portal-ui/svelte';

  interface Props {
    dark: boolean;
    onToggleTheme: () => void;
  }

  let { dark, onToggleTheme }: Props = $props();

  const billingItems = [
    { label: 'Monthly', value: 'monthly' },
    { label: 'Quarterly', value: 'quarterly' },
    { label: 'Yearly', value: 'yearly' }
  ];
  const workspaceOptions = [
    { label: 'Design system', value: 'design' },
    { label: 'Dashboard UI', value: 'dashboard' },
    { label: 'Marketing site', value: 'marketing' }
  ];
  const tabItems = [
    { label: 'Overview', value: 'overview', icon: 'dashboard' },
    { label: 'Activity', value: 'activity', icon: 'trending-up' },
    { label: 'Settings', value: 'settings', icon: 'settings-sliders' }
  ];
  const accordionItems: AccordionItem[] = [
    {
      title: 'How do bindable props work?',
      content:
        'Inputs, selects, rating, pagination and modals expose bindable props, so bind:value and bind:open stay in sync with parent state.'
    },
    {
      title: 'Are the components server-render safe?',
      content:
        'Interaction logic lives in Svelte effects and browser event handlers. Components never depend on the vanilla runtime.'
    },
    {
      title: 'Can the interface switch to dark mode?',
      content:
        'Set data-spui-theme="dark" on the html element. Every component reads the shared design tokens, so the whole page updates at once.'
    }
  ];
  const initialTags = ['Design system', 'Svelte 5', 'Accessible', 'Open source'];
  const tagTones: TagTone[] = ['primary', 'success', 'warning', 'danger'];
  const iconNames = [
    'home',
    'users',
    'package',
    'credit-card',
    'shopping-cart',
    'bar-chart',
    'bell',
    'shield',
    'tag',
    'truck',
    'sparkles',
    'moon',
    'sun',
    'heart',
    'star',
    'settings-sliders',
    'grid',
    'layers',
    'folder',
    'mail',
    'search',
    'filter',
    'download',
    'upload'
  ];

  let loadingDemo = $state(false);
  let inputName = $state('');
  let inputEmail = $state('not-an-email');
  let selectValue = $state('design');
  let segmentedValue = $state('monthly');

  let channelEmail = $state(true);
  let channelSms = $state(false);
  const channelsAll = $derived(channelEmail && channelSms);
  const channelsSome = $derived((channelEmail || channelSms) && !channelsAll);

  let radioValue = $state('standard');
  let switchLarge = $state(true);
  let switchMedium = $state(false);
  let switchSmall = $state(true);

  let ratingValue = $state(4);
  let level = $state('65');
  const levelNumber = $derived(Math.max(0, Math.min(100, Math.round(Number(level) || 0))));
  const emailValid = $derived(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputEmail.trim()));

  let tags = $state<string[]>([...initialTags]);
  let alertVisible = $state(true);
  let activeTab = $state('overview');
  let galleryPage = $state(3);
  let modalOpen = $state(false);

  function runLoadingDemo() {
    if (loadingDemo) return;
    loadingDemo = true;
    setTimeout(() => {
      loadingDemo = false;
      toast('Background task finished', { type: 'success' });
    }, 1200);
  }

  function removeTag(tag: string) {
    tags = tags.filter((entry) => entry !== tag);
    toast(`Tag removed: ${tag}`, { type: 'neutral' });
  }
</script>

<div class="spui-stack">
  <header class="spui-page-header">
    <div>
      <h1 class="spui-page-title">Component gallery</h1>
    </div>
    <div class="spui-page-actions">
      <SpButton
        variant="white"
        size="md"
        icon={dark ? 'sun' : 'moon'}
        aria-label="Toggle color theme"
        onclick={onToggleTheme}
      >
        {dark ? 'Light mode' : 'Dark mode'}
      </SpButton>
      <SpButton variant="white" size="md" icon="maximize" onclick={() => (modalOpen = true)}>
        Open modal
      </SpButton>
    </div>
  </header>

  <div class="gallery-grid">
    <SpCard
      id="gallery-buttons"
      class="g-span-2"
      title="Buttons"
      subtitle="Seven variants, three sizes, icon compositions and loading states"
    >
      <div class="demo-stack">
        <div>
          <div class="demo-label">Variants</div>
          <div class="demo-row">
            <SpButton onclick={() => toast('Primary action triggered', { type: 'success' })}>Primary</SpButton>
            <SpButton variant="secondary">Secondary</SpButton>
            <SpButton variant="white">White</SpButton>
            <SpButton variant="destructive">Destructive</SpButton>
            <SpButton variant="destructive-secondary">Destructive secondary</SpButton>
            <SpButton variant="ghost">Ghost</SpButton>
            <SpButton variant="link">Link</SpButton>
          </div>
        </div>

        <div>
          <div class="demo-label">Sizes and icons</div>
          <div class="demo-row">
            <SpButton size="lg" icon="plus">Large</SpButton>
            <SpButton size="md" icon="plus">Medium</SpButton>
            <SpButton size="sm" icon="plus">Small</SpButton>
            <SpButton variant="white" size="md" icon="download">White</SpButton>
            <SpButton variant="ghost" size="md" iconOnly icon="edit" aria-label="Edit example" />
            <SpButton variant="ghost" size="sm" iconOnly icon="trash" aria-label="Delete example" />
          </div>
        </div>

        <div>
          <div class="demo-label">States</div>
          <div class="demo-row">
            <SpButton loading>Loading</SpButton>
            <SpButton disabled>Disabled</SpButton>
            <SpButton variant="secondary" loading={loadingDemo} onclick={runLoadingDemo}>
              {loadingDemo ? 'Working...' : 'Run loading demo'}
            </SpButton>
          </div>
        </div>

        <div>
          <div class="demo-label">Block</div>
          <SpButton block icon="send" onclick={() => toast('Invitation sent', { type: 'success' })}>
            Send Invitation
          </SpButton>
        </div>
      </div>
    </SpCard>

    <SpCard id="gallery-inputs" title="Inputs" subtitle="Text fields, validation states and the custom select">
      <div class="demo-stack">
        <SpInput
          label="Full name"
          placeholder="e.g. Jessica Smith"
          hint="Shown on invoices and receipts."
          bind:value={inputName}
        />
        <SpInput
          label="Work email"
          type="email"
          icon="mail"
          bind:value={inputEmail}
          error={emailValid ? '' : 'Enter a valid email address.'}
          success={emailValid}
          hint="We only use this address for order updates."
        />
        <SpInput label="Disabled field" value="Read-only for this demo" disabled />
        <SpInput label="Small input" size="sm" placeholder="Small size" icon="search" />
        <SpInput label="Large input" size="lg" placeholder="Large size" fullWidth />
        <SpSelect
          label="Workspace"
          options={workspaceOptions}
          bind:value={selectValue}
          fullWidth
        />
        <p class="demo-readout">Selected workspace: <strong>{selectValue}</strong></p>
      </div>
    </SpCard>

    <SpCard title="Selection controls" subtitle="Checkbox, radio group, switches and a segmented control">
      <div class="demo-stack">
        <div>
          <div class="demo-label">Checkbox and indeterminate</div>
          <div class="demo-stack" style="gap: 10px">
            <SpCheckbox
              label="Select all channels"
              checked={channelsAll}
              indeterminate={channelsSome}
              onchange={(checked) => {
                channelEmail = checked;
                channelSms = checked;
              }}
            />
            <div style="display: flex; flex-direction: column; gap: 10px; padding-left: 26px">
              <SpCheckbox label="Product updates" bind:checked={channelEmail} />
              <SpCheckbox label="Weekly digest" bind:checked={channelSms} />
            </div>
          </div>
        </div>

        <div>
          <div class="demo-label">Radio group</div>
          <div class="demo-row">
            <SpRadio
              name="gallery-plan"
              value="standard"
              label="Standard"
              checked={radioValue === 'standard'}
              onchange={() => (radioValue = 'standard')}
            />
            <SpRadio
              name="gallery-plan"
              value="professional"
              label="Professional"
              checked={radioValue === 'professional'}
              onchange={() => (radioValue = 'professional')}
            />
            <SpRadio
              name="gallery-plan"
              value="enterprise"
              label="Enterprise"
              checked={radioValue === 'enterprise'}
              onchange={() => (radioValue = 'enterprise')}
            />
          </div>
          <p class="demo-readout">Selected plan: <strong>{radioValue}</strong></p>
        </div>

        <div>
          <div class="demo-label">Switches</div>
          <div class="demo-row">
            <SpSwitch size="lg" label="Large" bind:checked={switchLarge} />
            <SpSwitch size="md" label="Medium" bind:checked={switchMedium} />
            <SpSwitch size="sm" label="Small" bind:checked={switchSmall} />
            <SpSwitch label="Disabled" disabled />
          </div>
        </div>

        <div>
          <div class="demo-label">Segmented control</div>
          <SpSegmented items={billingItems} bind:value={segmentedValue} />
          <p class="demo-readout">Billing period: <strong>{segmentedValue}</strong></p>
        </div>
      </div>
    </SpCard>

    <SpCard title="Rating, progress and rings" subtitle="Interactive states driven by a single bound value">
      <div class="demo-stack">
        <div>
          <div class="demo-label">Rating</div>
          <div class="demo-row">
            <SpRating bind:value={ratingValue} label="Service rating" />
            <SpRating value={4.5} readonly label="Read-only rating" />
            <span class="demo-readout">Value: <strong>{ratingValue}</strong> of 5</span>
          </div>
        </div>

        <div>
          <div class="demo-label">Progress source</div>
          <div class="gallery-range">
            <SpInput
              type="range"
              min="0"
              max="100"
              step="1"
              bind:value={level}
              aria-label="Progress value"
              fullWidth
            />
          </div>
          <p class="demo-readout">Level: <strong>{levelNumber}%</strong></p>
        </div>

        <div class="split">
          <div class="progress-list">
            <div>
              <div class="demo-readout">Primary progress</div>
              <SpProgress value={levelNumber} />
            </div>
            <div>
              <div class="demo-readout">Success progress</div>
              <SpProgress value={levelNumber} tone="success" />
            </div>
            <div>
              <div class="demo-readout">Warning progress, small</div>
              <SpProgress value={levelNumber} tone="warning" size="sm" />
            </div>
            <div>
              <div class="demo-readout">Danger progress</div>
              <SpProgress value={levelNumber} tone="danger" />
            </div>
            <div>
              <div class="demo-readout">Grey progress</div>
              <SpProgress value={levelNumber} tone="grey" />
            </div>
          </div>
          <div class="ring-row">
            <SpRing value={levelNumber} size={112} />
            <SpRing value={levelNumber} size={72} tone="success" />
            <SpRing value={levelNumber} size={72} tone="warning" />
            <SpRing value={levelNumber} size={72} tone="danger" />
            <SpRing value={levelNumber} size={72} tone="grey" />
          </div>
        </div>
      </div>
    </SpCard>

    <SpCard title="Badges, tags, avatars and icons" subtitle="Compact data-display primitives">
      <div class="demo-stack">
        <div>
          <div class="demo-label">Badges</div>
          <div class="demo-row">
            <SpBadge>Primary</SpBadge>
            <SpBadge tone="success">Paid</SpBadge>
            <SpBadge tone="warning">Pending</SpBadge>
            <SpBadge tone="danger">Failed</SpBadge>
            <SpBadge tone="neutral">Draft</SpBadge>
            <SpBadge tone="primary" solid>Solid</SpBadge>
            <SpBadge tone="success" solid dot>Live</SpBadge>
            <SpBadge tone="neutral" dot>Idle</SpBadge>
            <SpBadge tone="primary" size="md">Medium</SpBadge>
          </div>
        </div>

        <div>
          <div class="demo-label">Tags</div>
          <div class="demo-row">
            {#each tags as tag, index (tag)}
              <SpTag
                tone={tagTones[index % tagTones.length]}
                closable
                closeLabel={`Remove ${tag}`}
                onclose={() => removeTag(tag)}
              >
                {tag}
              </SpTag>
            {/each}
            {#if tags.length === 0}
              <span class="demo-readout">All tags removed.</span>
              <SpButton variant="link" onclick={() => (tags = [...initialTags])}>Reset tags</SpButton>
            {/if}
          </div>
        </div>

        <div>
          <div class="demo-label">Avatars</div>
          <div class="avatar-row">
            <SpAvatar name="Jessica Smith" size={72} tone="blue" />
            <SpAvatar name="Andrew Brown" size={48} tone="green" />
            <SpAvatar name="Kevin Miller" size={36} tone="yellow" />
            <SpAvatar name="Ava Robinson" size={24} tone="purple" />
            <SpAvatar name="Noah Garcia" size={48} tone="cyan" />
            <SpAvatar name="Mark Lewis" size={48} tone="red" />
            <SpAvatar name="Ella Walker" size={48} tone="grey" />
            <SpAvatar size={48} tone="blue" icon="camera" />
          </div>
        </div>

        <div>
          <div class="demo-label">Icons</div>
          <div class="icon-grid">
            {#each iconNames as iconName (iconName)}
              <span class="icon-tile">
                <SpIcon name={iconName} size={24} />
                <span>{iconName}</span>
              </span>
            {/each}
          </div>
        </div>
      </div>
    </SpCard>

    <SpCard id="gallery-feedback" title="Alerts and toasts" subtitle="Inline banners and the global toast queue">
      <div class="demo-stack">
        <div class="demo-stack" style="gap: 10px">
          {#if alertVisible}
            <SpAlert
              tone="primary"
              light
              dismissible
              ondismiss={() => {
                alertVisible = false;
                toast('Alert dismissed', { type: 'neutral' });
              }}
            >
              A new Svelte 5 binding is available for this workspace.
            </SpAlert>
          {:else}
            <div class="demo-row">
              <SpButton
                variant="white"
                size="sm"
                icon="refresh"
                onclick={() => (alertVisible = true)}
              >
                Show dismissible alert
              </SpButton>
            </div>
          {/if}
          <SpAlert tone="success">Payment received for order #ORD-7841.</SpAlert>
          <SpAlert tone="warning" light>Shipping address is missing for 2 pending orders.</SpAlert>
          <SpAlert tone="danger" light>Order #ORD-7834 failed during payment capture.</SpAlert>
          <SpAlert tone="neutral" light>Last data sync completed at 09:42.</SpAlert>
        </div>

        <div>
          <div class="demo-label">Toast types</div>
          <div class="demo-row">
            <SpButton
              variant="white"
              size="sm"
              icon="check-circle"
              onclick={() => toast('Order saved successfully', { type: 'success' })}
            >
              Success
            </SpButton>
            <SpButton
              variant="white"
              size="sm"
              icon="alert-triangle"
              onclick={() => toast('Inventory is running low', { type: 'warning' })}
            >
              Warning
            </SpButton>
            <SpButton
              variant="white"
              size="sm"
              icon="alert-circle"
              onclick={() => toast('Could not reach the payment gateway', { type: 'danger' })}
            >
              Danger
            </SpButton>
            <SpButton
              variant="white"
              size="sm"
              icon="info"
              onclick={() => toast('Draft stored locally', { type: 'neutral' })}
            >
              Neutral
            </SpButton>
          </div>
        </div>
      </div>
    </SpCard>

    <SpCard
      title="Tabs, accordion and pagination"
      subtitle="Navigation and disclosure patterns with live state"
    >
      <div class="demo-stack">
        <div>
          <SpTabs items={tabItems} bind:value={activeTab} pills aria-label="Gallery tabs" />
          <div style="margin-top: 14px">
            {#if activeTab === 'overview'}
              <p class="demo-readout">
                <strong>Overview.</strong> Tabs expose bind:value and fall back to the first item when the
                value is empty.
              </p>
            {:else if activeTab === 'activity'}
              <p class="demo-readout">
                <strong>Activity.</strong> Arrow keys move between tabs and the active tab stays in the tab
                order.
              </p>
            {:else}
              <p class="demo-readout">
                <strong>Settings.</strong> Panels are rendered by the consumer from the active value.
              </p>
            {/if}
          </div>
        </div>

        <div>
          <div class="demo-label">Accordion</div>
          <SpAccordion items={accordionItems} />
        </div>

        <div>
          <div class="demo-label">Pagination</div>
          <SpPagination bind:page={galleryPage} pageCount={12} aria-label="Gallery pagination" />
          <p class="demo-readout">Current page: <strong>{galleryPage}</strong> of 12</p>
        </div>
      </div>
    </SpCard>
  </div>

  <section id="gallery-data" class="spui-stack">
    <div>
      <h2 class="spui-card__title">Card variants</h2>
      <p class="spui-card__subtitle">
        Flat, bordered and bordered-shadow surfaces with header and action snippets.
      </p>
    </div>
    <div class="spui-row">
      <div class="spui-col-4">
        <SpCard flat title="Flat card" subtitle="No shadow, blends into the page">
          <p class="demo-readout">
            Use flat cards inside already elevated surfaces such as drawers or nested panels.
          </p>
        </SpCard>
      </div>
      <div class="spui-col-4">
        <SpCard bordered title="Bordered card" subtitle="Hairline border, no shadow">
          <p class="demo-readout">
            Bordered cards separate dense settings groups without adding depth.
          </p>
        </SpCard>
      </div>
      <div class="spui-col-4">
        <SpCard borderedShadow pad="sm" title="Bordered shadow" subtitle="Compact padding">
          {#snippet actions()}
            <SpButton variant="ghost" size="sm" iconOnly icon="edit" aria-label="Edit card" />
          {/snippet}
          <p class="demo-readout">Header actions are passed through the actions snippet.</p>
        </SpCard>
      </div>
    </div>
  </section>
</div>

<SpModal
  bind:open={modalOpen}
  title="Svelte 5 modal"
  subtitle="Portal, focus trap and scroll lock"
  size={620}
>
  {#snippet children()}
    <div class="modal-copy">
      <p>
        SpModal renders through a portal to the document body, traps keyboard focus while open, closes on
        Escape or overlay click, and locks page scrolling.
      </p>
      <SpInput
        label="Try the focus trap"
        placeholder="Press Tab to cycle through controls"
        hint="Focus returns to the opener when the modal closes."
      />
    </div>
  {/snippet}
  {#snippet footer()}
    <SpButton variant="white" size="md" onclick={() => (modalOpen = false)}>Close</SpButton>
    <SpButton
      size="md"
      icon="check"
      onclick={() => {
        modalOpen = false;
        toast('Modal confirmed', { type: 'success' });
      }}
    >
      Confirm
    </SpButton>
  {/snippet}
</SpModal>

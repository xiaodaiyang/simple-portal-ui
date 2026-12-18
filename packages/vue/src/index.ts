import '@simple-portal-ui/core/css';
import type { App, Component } from 'vue';
import SpAccordion from './components/SpAccordion.vue';
import SpAlert from './components/SpAlert.vue';
import SpAvatar from './components/SpAvatar.vue';
import SpBadge from './components/SpBadge.vue';
import SpButton from './components/SpButton.vue';
import SpCard from './components/SpCard.vue';
import SpCheckbox from './components/SpCheckbox.vue';
import SpIcon from './components/SpIcon.vue';
import SpInput from './components/SpInput.vue';
import SpModal from './components/SpModal.vue';
import SpPagination from './components/SpPagination.vue';
import SpProgress from './components/SpProgress.vue';
import SpRadio from './components/SpRadio.vue';
import SpRating from './components/SpRating.vue';
import SpRing from './components/SpRing.vue';
import SpSegmented from './components/SpSegmented.vue';
import SpSelect from './components/SpSelect.vue';
import SpSwitch from './components/SpSwitch.vue';
import SpTabs from './components/SpTabs.vue';
import SpTag from './components/SpTag.vue';
import SpToastProvider from './components/SpToastProvider.vue';
import {
  TOAST_INJECTION_KEY,
  createToastStore,
  ensureToastHost,
  fallbackToastStore,
  useToast
} from './composables/useToast';

export {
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
  SpToastProvider,
  TOAST_INJECTION_KEY,
  createToastStore,
  useToast
};

export type {
  SpAccordionItem,
  SpAvatarSize,
  SpAvatarTone,
  SpButtonVariant,
  SpNormalizedOption,
  SpProgressTone,
  SpSegmentedItem,
  SpSelectOption,
  SpSize,
  SpTabItem,
  SpToastApi,
  SpToastEntry,
  SpToastOptions,
  SpToastType,
  SpTone
} from './types';

const components: Record<string, Component> = {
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
  SpToastProvider
};

export interface SpuiPluginOptions {
  /** Register a fallback toast host on document.body when no SpToastProvider is mounted. Default: true. */
  toastHost?: boolean;
}

export const SpuiPlugin = {
  install(app: App, options: SpuiPluginOptions = {}): void {
    for (const [name, component] of Object.entries(components)) {
      app.component(name, component);
    }
    app.provide(TOAST_INJECTION_KEY, fallbackToastStore.api);
    if (options.toastHost !== false) {
      ensureToastHost();
    }
  }
};

export default SpuiPlugin;

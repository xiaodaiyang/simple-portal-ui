// simple-portal-ui — docs registry
import { componentsDoc } from './components.mjs';
import { colorsDoc, typographyDoc, iconsDoc } from './foundations.mjs';
import { homeDoc, gettingStartedDoc, variationsDoc } from './site.mjs';
import { frameworksDoc } from './frameworks.mjs';
import { effectsDoc } from './effects.mjs';

export const docs = {
  'docs/index.html': homeDoc(),
  'docs/getting-started.html': gettingStartedDoc(),
  'docs/colors.html': colorsDoc(),
  'docs/typography.html': typographyDoc(),
  'docs/icons.html': iconsDoc(),
  'docs/components.html': componentsDoc(),
  'docs/frameworks.html': frameworksDoc(),
  'docs/effects.html': effectsDoc(),
  'docs/variations.html': variationsDoc()
};

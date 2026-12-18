// simple-portal-ui — docs registry
import { componentsDoc } from './components.mjs';
import { colorsDoc, typographyDoc, iconsDoc } from './foundations.mjs';
import { homeDoc, gettingStartedDoc, variationsDoc } from './site.mjs';

export const docs = {
  'docs/index.html': homeDoc(),
  'docs/getting-started.html': gettingStartedDoc(),
  'docs/colors.html': colorsDoc(),
  'docs/typography.html': typographyDoc(),
  'docs/icons.html': iconsDoc(),
  'docs/components.html': componentsDoc(),
  'docs/variations.html': variationsDoc()
};

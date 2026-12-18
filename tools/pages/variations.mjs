// simple-portal-ui — Design Variations: dark & white navigation dashboards
import { appPage } from '../lib.mjs';
import { dashboard1Content } from './dashboards.mjs';

export const variationPages = {
  'pages/dashboard-dark.html': appPage({
    title: 'Dashboard · Dark navigation',
    active: 'dashboard',
    content: dashboard1Content(),
    scripts: ['charts'],
    sidebarVariant: 'dark'
  }),
  'pages/dashboard-white.html': appPage({
    title: 'Dashboard · White navigation',
    active: 'dashboard',
    content: dashboard1Content(),
    scripts: ['charts'],
    sidebarVariant: 'white'
  })
};

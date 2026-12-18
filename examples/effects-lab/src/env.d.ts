declare module '@simple-portal-ui/core/css';

declare module '@simple-portal-ui/core/icons' {
  export const icons: Record<string, string>;
  export const illustrations: Record<string, string>;
  export const iconCategories: Record<string, string[]>;
}

declare module '../../../effects/spui-bridge.css?raw' {
  const css: string;
  export default css;
}

import { Chart } from '@antv/g2';
import type { OrderPoint, SalesDay, MonthPoint, AgeSlice, FunnelStage, DeviceShare } from './data';

const FONT = 'Inter, "Segoe UI", system-ui, sans-serif';
const AXIS_LABEL = { labelFill: '#7E84A3', labelFontSize: 12, labelFontFamily: FONT, labelStroke: 'transparent', line: false, tick: false, title: false } as const;

/** Smooth line chart: orders over time, two series, brush highlight + legend filter. */
export function createOrdersChart(container: HTMLElement, data: OrderPoint[]) {
  const chart = new Chart({
    container,
    autoFit: true,
    height: 300,
    paddingLeft: 44,
    paddingRight: 16,
    paddingTop: 38,
    paddingBottom: 34
  });

  chart
    .line()
    .data(data)
    .encode('x', 'hour')
    .encode('y', 'orders')
    .encode('color', 'series')
    .encode('shape', 'smooth')
    .scale('y', { domain: [0, 120], nice: true })
    .scale('color', { domain: ['Previous', 'Current'], range: ['#a1a7c4', '#1e5eff'] })
    .axis('x', { ...AXIS_LABEL })
    .axis('y', {
      ...AXIS_LABEL,
      grid: true,
      gridStroke: '#E6E9F4',
      gridLineDash: [3, 5],
      gridLineWidth: 1
    })
    .legend('color', {
      position: 'top',
      layout: { justifyContent: 'flex-end' },
      itemLabelFill: '#5A607F',
      itemLabelFontSize: 13,
      itemLabelFontFamily: FONT,
      itemMarkerSize: 10
    })
    .style('lineWidth', 3)
    .style('lineJoin', 'round')
    .style('lineCap', 'round')
    .animate('enter', { type: 'pathIn', duration: 900, easing: 'ease-out' })
    .animate('update', { type: 'morphing', duration: 650, easing: 'ease-out' })
    .interaction('tooltip', { shared: true, series: true })
    .interaction('brushXHighlight', true)
    .interaction('legendFilter', true);

  chart.render();
  return chart;
}

/** Column chart with one highlighted peak day. */
export function createSalesChart(container: HTMLElement, data: SalesDay[]) {
  const chart = new Chart({
    container,
    autoFit: true,
    height: 232,
    paddingLeft: 8,
    paddingRight: 8,
    paddingTop: 26,
    paddingBottom: 28
  });

  chart
    .interval()
    .data(data)
    .encode('x', 'day')
    .encode('y', 'sales')
    .encode('color', 'tone')
    .scale('y', { domain: [0, 100] })
    .scale('color', { domain: ['regular', 'peak'], range: ['#25e191', '#1e5eff'] })
    .axis('x', { ...AXIS_LABEL })
    .axis('y', false)
    .legend(false)
    .style('radiusTopLeft', 4)
    .style('radiusTopRight', 4)
    .style('maxWidth', 14)
    .animate('enter', { type: 'scaleInY', duration: 750, easing: 'backOut', delay: 0 })
    .interaction('tooltip', { title: 'day' });

  chart.render();
  return chart;
}

/** Area + line composition for monthly customer growth. */
export function createGrowthChart(container: HTMLElement, data: MonthPoint[]) {
  const chart = new Chart({
    container,
    autoFit: true,
    height: 286,
    paddingLeft: 46,
    paddingRight: 18,
    paddingTop: 18,
    paddingBottom: 32
  });

  chart
    .area()
    .data(data)
    .encode('x', 'month')
    .encode('y', 'customers')
    .encode('shape', 'smooth')
    .scale('y', { domain: [0, 500], nice: true })
    .style('fill', 'linear-gradient(-90deg, rgba(30, 94, 255, 0.04) 0%, rgba(30, 94, 255, 0.28) 100%)')
    .style('fillOpacity', 0.9)
    .axis('x', {
      ...AXIS_LABEL,
      labelFilter: (label: unknown, index: number) => index % 2 === 0
    })
    .axis('y', {
      ...AXIS_LABEL,
      grid: true,
      gridStroke: '#E6E9F4',
      gridLineDash: [3, 5],
      gridLineWidth: 1
    })
    .animate('enter', { type: 'fadeIn', duration: 800 });

  chart
    .line()
    .data(data)
    .encode('x', 'month')
    .encode('y', 'customers')
    .encode('shape', 'smooth')
    .scale('y', { domain: [0, 500], nice: true })
    .style('stroke', '#1e5eff')
    .style('lineWidth', 3)
    .style('lineCap', 'round')
    .animate('enter', { type: 'pathIn', duration: 900, easing: 'ease-out' });

  chart.interaction('tooltip', { shared: true });
  chart.render();
  return chart;
}

/** Donut chart for age distribution. */
export function createAgeChart(container: HTMLElement, data: AgeSlice[]) {
  const chart = new Chart({
    container,
    autoFit: true,
    height: 232,
    paddingLeft: 12,
    paddingRight: 12,
    paddingTop: 4,
    paddingBottom: 4
  });

  chart.coordinate({ type: 'theta', innerRadius: 0.68, outerRadius: 0.94 });

  chart
    .interval()
    .data(data)
    .transform({ type: 'stackY' })
    .encode('y', 'value')
    .encode('color', 'name')
    .scale('color', { range: ['#1e5eff', '#4f81ff', '#89abff', '#d9e4ff'] })
    .legend(false)
    .style('stroke', '#ffffff')
    .style('lineWidth', 2)
    .style('radius', 4)
    .animate('enter', { type: 'fadeIn', duration: 650 })
    .interaction('tooltip', { title: 'name' });

  chart.text().style('text', '50%').style('x', '50%').style('y', '47%').style('fill', '#131523').style('fontSize', 22).style('fontWeight', 700).style('textAlign', 'center').style('fontFamily', FONT);
  chart.text().style('text', '0-18 years').style('x', '50%').style('y', '58%').style('fill', '#7E84A3').style('fontSize', 12).style('textAlign', 'center').style('fontFamily', FONT);

  chart.render();
  return chart;
}

/** Horizontal bar chart for funnel stages. */
export function createFunnelChart(container: HTMLElement, data: FunnelStage[]) {
  const chart = new Chart({
    container,
    autoFit: true,
    height: 264,
    paddingLeft: 150,
    paddingRight: 56,
    paddingTop: 8,
    paddingBottom: 8
  });

  chart.coordinate({ transform: [{ type: 'transpose' }] });

  chart
    .interval()
    .data(data)
    .encode('x', 'stage')
    .encode('y', 'visitors')
    .encode('color', 'stage')
    .scale('x', { domain: ['Visited site', 'Added to cart', 'Proceed to checkout', 'Made a purchase'] })
    .scale('y', { domain: [0, 2800] })
    .scale('color', { range: ['#1e5eff', '#4f81ff', '#89abff', '#d9e4ff'] })
    .axis('x', {
      ...AXIS_LABEL,
      labelFill: '#333752',
      labelFontSize: 13,
      labelFontWeight: 500
    })
    .axis('y', false)
    .legend(false)
    .style('radiusTopRight', 6)
    .style('radiusBottomRight', 6)
    .style('maxHeight', 34)
    .label({
      text: (d: FunnelStage) => d.label,
      position: 'inside',
      fill: (_d: FunnelStage, index: number) => (index < 2 ? '#ffffff' : '#131523'),
      fontSize: 13,
      fontWeight: 600,
      fontFamily: FONT
    })
    .animate('enter', { type: 'scaleInX', duration: 800, easing: 'ease-out', delay: 80 })
    .interaction('tooltip', { title: 'stage' });

  chart.render();
  return chart;
}

/** Vertical column chart for device share. */
export function createDeviceChart(container: HTMLElement, data: DeviceShare[]) {
  const chart = new Chart({
    container,
    autoFit: true,
    height: 272,
    paddingLeft: 40,
    paddingRight: 14,
    paddingTop: 36,
    paddingBottom: 32
  });

  chart
    .interval()
    .data(data)
    .encode('x', 'device')
    .encode('y', 'share')
    .scale('y', { domain: [0, 70] })
    .style('fill', (d: DeviceShare) => (d.device === 'Mobile' ? '#1e5eff' : '#b6cbff'))
    .style('radiusTopLeft', 6)
    .style('radiusTopRight', 6)
    .style('maxWidth', 34)
    .axis('x', { ...AXIS_LABEL })
    .axis('y', {
      ...AXIS_LABEL,
      grid: true,
      gridStroke: '#E6E9F4',
      gridLineDash: [3, 5]
    })
    .label({ text: (d: DeviceShare) => `${d.share}%`, position: 'top', fill: '#5A607F', fontSize: 12, fontWeight: 600, fontFamily: FONT, dy: -20 })
    .animate('enter', { type: 'scaleInY', duration: 700, easing: 'backOut', delay: 60 })
    .interaction('tooltip', { title: 'device' });

  chart.render();
  return chart;
}

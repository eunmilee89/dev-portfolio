/** public/scripts/perf-tier.js가 페이지를 그리기 전에 <html>에 붙이는 값과 같아야 한다 */
const LOW_PERFORMANCE_TIER = 'low';

/** 저사양 기기에서는 무거운 인터랙션을 끈다. 서버 렌더링 중에는 기기를 알 수 없으므로 false */
export function isLowPerformanceDevice(): boolean {
  if (typeof document === 'undefined') return false;
  return document.documentElement.dataset.perf === LOW_PERFORMANCE_TIER;
}

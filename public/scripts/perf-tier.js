// 웹에는 기기 성능을 알려주는 미디어 쿼리가 없어서, 코어 수 · 메모리 · 데이터 절약 모드로 저사양 기기를 추정한다.
// 무거운 애니메이션이 한 번 그려진 뒤 꺼지지 않도록 React보다 먼저 실행되어 <html>에 표시만 남긴다.
// 표시 값은 src/shared/lib/performance.ts, globals.css의 perf-low 변형과 맞춰야 한다.
// 일반 <script>의 최상위 const는 페이지 전역 스코프에 남으므로 함수로 감싼다.
(() => {
  const MAX_LOW_CPU_CORES = 4;
  const MAX_LOW_MEMORY_GB = 4;

  const cores = navigator.hardwareConcurrency;
  // Safari · Firefox는 deviceMemory를 주지 않으므로 값이 있을 때만 본다
  const memory = navigator.deviceMemory;
  const isSaveData = navigator.connection?.saveData === true;

  const isLowCpu = typeof cores === "number" && cores <= MAX_LOW_CPU_CORES;
  const isLowMemory = typeof memory === "number" && memory <= MAX_LOW_MEMORY_GB;

  if (isLowCpu || isLowMemory || isSaveData) {
    document.documentElement.dataset.perf = "low";
  }
})();

// 웹에는 기기 성능을 알려주는 미디어 쿼리가 없어서, 코어 수 · 메모리 · 데이터 절약 모드로 저사양 기기를 추정한다.
// 무거운 애니메이션이 한 번 그려진 뒤 꺼지지 않도록 React보다 먼저 실행되어 <html>에 표시만 남긴다.
// 표시 값은 src/shared/lib/performance.ts, globals.css의 perf-low 변형과 맞춰야 한다.
(function () {
  var MAX_LOW_CPU_CORES = 4;
  var MAX_LOW_MEMORY_GB = 4;

  var cores = navigator.hardwareConcurrency;
  // Safari · Firefox는 deviceMemory를 주지 않으므로 값이 있을 때만 본다
  var memory = navigator.deviceMemory;
  var isSaveData = Boolean(navigator.connection && navigator.connection.saveData);

  var isLowCpu = typeof cores === "number" && cores <= MAX_LOW_CPU_CORES;
  var isLowMemory = typeof memory === "number" && memory <= MAX_LOW_MEMORY_GB;

  if (isLowCpu || isLowMemory || isSaveData) {
    document.documentElement.dataset.perf = "low";
  }
})();

(function() {
  var audioCtx = null;

  function initCtx() {
    if (!audioCtx) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  // 極簡清脆點擊音效（類似 iPhone 輕微機械/玻璃觸控音）
  function playClickSound() {
    initCtx();
    if (!audioCtx) return;

    var now = audioCtx.currentTime;
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.045);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  // 只要點到按鈕、分頁、導覽列、膠囊標籤，就觸發點擊音
  document.addEventListener("pointerdown", function(e) {
    var target = e.target.closest("button, .nav-item, .tab-btn, .act-btn, .wear-chip, .act-mini, .del-btn, .room-scene");
    if (target) {
      playClickSound();
    }
  }, true);
})();
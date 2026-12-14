(() => {
  "use strict";

  const PREF_KEY = "vnr202_sound_enabled";
  const VOLUME_KEY = "vnr202_sound_volume";
  const themes = {
    lobby: { notes: [130.81, 164.81, 196, 261.63, 196, 164.81, 146.83, 220], lead: [392, 493.88, 587.33, 783.99, 698.46, 587.33, 523.25, 440], beat: 520, wave: "sawtooth", level: 0.19 },
    b52: { notes: [73.42, 73.42, 98, 82.41, 73.42, 110, 98, 65.41], lead: [392, 440, 523.25, 587.33, 523.25, 440, 392, 329.63], beat: 560, wave: "sawtooth", level: 0.27 },
    maze: { notes: [49, 55, 65.41, 49, 73.42, 65.41, 55, 46.25], lead: [293.66, 349.23, 392, 349.23, 329.63, 293.66, 261.63, 293.66], beat: 470, wave: "sawtooth", level: 0.25 },
    puzzle: { notes: [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23], beat: 410, wave: "sine", level: 0.17 }
  };
  let enabled = localStorage.getItem(PREF_KEY) !== "off";
  let volume = Math.max(0, Math.min(100, Number(localStorage.getItem(VOLUME_KEY) ?? 70))) / 100;
  let audioContext = null;
  let masterGain = null;
  let scene = null;
  let musicTimer = null;
  let noteIndex = 0;
  let noiseBuffer = null;

  function updateButton() {
    const button = document.querySelector("#btnSoundToggle");
    if (!button) return;
    button.textContent = enabled ? "🔊 Âm thanh" : "🔇 Âm thanh";
    button.setAttribute("aria-pressed", String(enabled));
    button.title = enabled ? "Tắt âm thanh trò chơi" : "Bật âm thanh trò chơi";
    const slider = document.querySelector("#soundVolume");
    const value = document.querySelector("#soundVolumeValue");
    if (slider) slider.value = String(Math.round(volume * 100));
    if (value) value.textContent = `${Math.round(volume * 100)}%`;
  }

  function initContext() {
    if (audioContext) return audioContext;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioContext = new AudioContextClass();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.78 * volume;
    masterGain.connect(audioContext.destination);
    noiseBuffer = audioContext.createBuffer(1, Math.floor(audioContext.sampleRate * 0.5), audioContext.sampleRate);
    const channel = noiseBuffer.getChannelData(0);
    for (let i = 0; i < channel.length; i++) channel[i] = (Math.random() * 2 - 1) * (1 - i / channel.length);
    return audioContext;
  }

  function unlock() {
    if (!enabled) return;
    const context = initContext();
    if (context?.state === "suspended") context.resume().then(startMusic).catch(() => {});
    else startMusic();
  }

  function tone(frequency, duration = 0.16, options = {}) {
    if (!enabled || !audioContext || !masterGain) return;
    const start = audioContext.currentTime + (options.delay || 0);
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = options.wave || "sine";
    oscillator.frequency.setValueAtTime(Math.max(30, frequency), start);
    if (options.endFrequency) oscillator.frequency.exponentialRampToValueAtTime(Math.max(30, options.endFrequency), start + duration);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, options.volume || 0.06), start + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(masterGain);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.025);
  }

  function noise(duration = 0.12, volume = 0.06, cutoff = 1800) {
    if (!enabled || !audioContext || !masterGain || !noiseBuffer) return;
    const source = audioContext.createBufferSource();
    const filter = audioContext.createBiquadFilter();
    const gain = audioContext.createGain();
    source.buffer = noiseBuffer;
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    gain.gain.setValueAtTime(volume, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    source.start();
    source.stop(audioContext.currentTime + duration);
  }

  function musicBeat() {
    const theme = themes[scene];
    if (!enabled || !audioContext || !theme || audioContext.state !== "running") return;
    const note = theme.notes[noteIndex % theme.notes.length];
    const noteOctave = scene === "puzzle" ? note : note * (noteIndex % 4 === 2 ? 2 : 1);
    tone(noteOctave, scene === "maze" ? 0.58 : 0.38, { wave: theme.wave, volume: theme.level * 0.9 });
    if (theme.lead) {
      const lead = theme.lead[noteIndex % theme.lead.length];
      tone(lead, 0.28, { wave: scene === "b52" ? "sawtooth" : "triangle", volume: scene === "b52" ? 0.105 : 0.075 });
      if (noteIndex % 4 === 0) {
        noise(0.16, scene === "b52" ? 0.075 : 0.045, 1250);
        tone(55, 0.3, { endFrequency: 38, wave: "sine", volume: 0.1 });
        [1, 1.25, 1.5].forEach(ratio => tone(lead * ratio, 0.36, { wave: "sawtooth", volume: 0.028 }));
      } else if (noteIndex % 2 === 1) {
        noise(0.055, 0.026, 2100);
      }
    }
    if (scene === "b52" && noteIndex % 2 === 0) {
      noise(0.12, 0.055, 300);
      tone(42, 0.32, { endFrequency: 34, wave: "sine", volume: 0.09 });
    }
    if (scene === "maze" && noteIndex % 4 === 0) tone(note / 2, 0.65, { wave: "sine", volume: 0.055 });
    noteIndex++;
  }

  function stopMusic() {
    clearInterval(musicTimer);
    musicTimer = null;
  }

  function startMusic() {
    stopMusic();
    if (!enabled || !scene || !audioContext || audioContext.state !== "running") return;
    noteIndex = 0;
    musicBeat();
    musicTimer = setInterval(musicBeat, themes[scene].beat);
  }

  function setScene(nextScene) {
    scene = themes[nextScene] ? nextScene : null;
    if (!scene) stopMusic();
    else if (enabled) unlock();
  }

  function playEffect(name) {
    switch (name) {
      case "shoot":
        noise(0.2, 0.16, 1500);
        tone(190, 0.25, { endFrequency: 42, wave: "sawtooth", volume: 0.2 });
        tone(780, 0.055, { endFrequency: 190, wave: "square", volume: 0.08 });
        break;
      case "enemy-shot":
        noise(0.16, 0.14, 1800);
        tone(260, 0.2, { endFrequency: 55, wave: "square", volume: 0.16 });
        break;
      case "explosion":
        noise(0.62, 0.24, 1000);
        tone(105, 0.62, { endFrequency: 30, wave: "triangle", volume: 0.25 });
        tone(48, 0.72, { endFrequency: 28, wave: "sine", volume: 0.2, delay: 0.04 });
        break;
      case "empty": tone(130, 0.08, { endFrequency: 75, wave: "square", volume: 0.04 }); break;
      case "correct":
        tone(660, 0.13, { volume: 0.055 });
        tone(880, 0.2, { delay: 0.11, volume: 0.06 });
        break;
      case "wrong":
        tone(220, 0.22, { endFrequency: 130, wave: "triangle", volume: 0.065 });
        break;
      case "step": noise(0.045, 0.018, 620); tone(105, 0.06, { volume: 0.012 }); break;
      case "bump": tone(155, 0.075, { endFrequency: 95, wave: "square", volume: 0.025 }); break;
      case "gate": tone(520, 0.13, { wave: "triangle", volume: 0.045 }); tone(780, 0.24, { delay: 0.1, volume: 0.05 }); break;
      case "caught": tone(120, 0.55, { endFrequency: 42, wave: "sawtooth", volume: 0.095 }); break;
      case "escape":
        [392, 494, 587, 784].forEach((hz, index) => tone(hz, 0.38, { delay: index * 0.13, wave: "triangle", volume: 0.06 }));
        break;
      case "tile": tone(540, 0.055, { endFrequency: 410, wave: "triangle", volume: 0.025 }); break;
      case "win":
        [523, 659, 784, 1047].forEach((hz, index) => tone(hz, 0.32, { delay: index * 0.15, wave: "sine", volume: 0.065 }));
        break;
    }
  }

  function effect(name) {
    if (!enabled) return;
    const context = initContext();
    if (!context) return;
    if (context.state !== "running") {
      context.resume().then(() => {
        if (enabled) {
          startMusic();
          playEffect(name);
        }
      }).catch(() => {});
      return;
    }
    playEffect(name);
  }

  document.addEventListener("pointerdown", unlock, { passive: true });
  document.addEventListener("keydown", unlock);
  document.querySelector("#btnSoundToggle")?.addEventListener("click", () => {
    enabled = !enabled;
    localStorage.setItem(PREF_KEY, enabled ? "on" : "off");
    updateButton();
    if (enabled) unlock();
    else stopMusic();
  });
  document.querySelector("#soundVolume")?.addEventListener("input", event => {
    volume = Math.max(0, Math.min(100, Number(event.target.value))) / 100;
    localStorage.setItem(VOLUME_KEY, String(Math.round(volume * 100)));
    if (masterGain && audioContext) masterGain.gain.setTargetAtTime(0.78 * volume, audioContext.currentTime, 0.04);
    updateButton();
  });
  updateButton();
  setScene("lobby");

  window.VNR202Audio = { setScene, effect };
})();

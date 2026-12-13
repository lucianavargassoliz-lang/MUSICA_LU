// Sonidos sintetizados con Web Audio API (sin archivos de audio)

let contexto: AudioContext | null = null;

function audio(): AudioContext {
  if (!contexto) contexto = new AudioContext();
  if (contexto.state === "suspended") contexto.resume();
  return contexto;
}

// Frecuencia de una nota por número MIDI (60 = Do central)
export function frecuencia(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Piano: varios armónicos que se apagan poco a poco
export function tocarPiano(midi: number) {
  const ac = audio();
  const f = frecuencia(midi);
  const ahora = ac.currentTime;
  const salida = ac.createGain();
  salida.gain.setValueAtTime(0.0001, ahora);
  salida.gain.exponentialRampToValueAtTime(0.35, ahora + 0.01);
  salida.gain.exponentialRampToValueAtTime(0.0001, ahora + 1.8);
  salida.connect(ac.destination);

  const armonicos: [number, number, OscillatorType][] = [
    [1, 0.6, "triangle"],
    [2, 0.25, "sine"],
    [3, 0.1, "sine"],
    [4, 0.05, "sine"],
  ];
  for (const [mult, vol, tipo] of armonicos) {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = tipo;
    osc.frequency.value = f * mult;
    g.gain.value = vol;
    osc.connect(g).connect(salida);
    osc.start(ahora);
    osc.stop(ahora + 1.9);
  }
}

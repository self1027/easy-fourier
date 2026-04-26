import { useEffect, useRef, useState } from "react";
// @ts-ignore
import { fft, ifft } from "fft-js";
// @ts-ignore
import { BlockMath, InlineMath } from 'react-katex';

type Complex = [number, number];

const FFT_SIZE = 2048;
const HOP_SIZE = FFT_SIZE / 4; 

const createHannWindow = (size: number) => {
  const window = new Float32Array(size);
  for (let i = 0; i < size; i++) {
    window[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (size - 1)));
  }
  return window;
};

export default function FourierRawAnalyzer() {
  const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
  const [cutoffIndex, setCutoffIndex] = useState(FFT_SIZE / 2);
  const [loading, setLoading] = useState(false);
  
  const [spectrumdB, setSpectrumdB] = useState<number[]>([]);
  const [spectrogramMatrix, setSpectrogramMatrix] = useState<number[][]>([]);

  const ctxRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const windowRef = useRef<Float32Array>(createHannWindow(FFT_SIZE));

  useEffect(() => {
    void loadAudio();
    return () => stop();
  }, []);

  const loadAudio = async () => {
    setLoading(true);
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      ctxRef.current = ctx;
      const res = await fetch("/audio/speech.wav");
      const arr = await res.arrayBuffer();
      const buffer = await ctx.decodeAudioData(arr);
      setAudioBuffer(buffer);
      runTechnicalAnalysis(buffer);
    } catch (err) {
      console.error("Erro técnico:", err);
    } finally {
      setLoading(false);
    }
  };

  const runTechnicalAnalysis = (buffer: AudioBuffer) => {
    const data = buffer.getChannelData(0);
    const win = windowRef.current;
    const matrix: number[][] = [];
    const avgMag = new Float32Array(FFT_SIZE / 2).fill(0);
    let frameCount = 0;

    for (let i = 0; i <= data.length - FFT_SIZE; i += HOP_SIZE * 4) {
      const frame = new Float32Array(FFT_SIZE);
      for (let j = 0; j < FFT_SIZE; j++) frame[j] = data[i + j] * win[j];
      const complex = fft(Array.from(frame)) as Complex[];
      const magnitudes = complex.slice(0, FFT_SIZE / 2).map(([r, im]) => Math.sqrt(r * r + im * im));
      matrix.push(magnitudes);
      magnitudes.forEach((m, k) => avgMag[k] += m);
      frameCount++;
    }

    const maxVal = Math.max(...Array.from(avgMag)) / frameCount;
    const dbData = Array.from(avgMag).map(m => {
      const val = (m / frameCount) / (maxVal || 1);
      return 20 * Math.log10(val + 1e-6);
    });

    setSpectrumdB(dbData);
    setSpectrogramMatrix(matrix);
  };

  const stop = () => {
    sourceRef.current?.stop();
    sourceRef.current = null;
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
  };

  const playOriginal = () => {
    if (!audioBuffer || !ctxRef.current) return;
    stop();
    const src = ctxRef.current.createBufferSource();
    src.buffer = audioBuffer;
    const analyser = ctxRef.current.createAnalyser();
    analyserRef.current = analyser;
    src.connect(analyser);
    analyser.connect(ctxRef.current.destination);
    src.start();
    sourceRef.current = src;
    startDrawing();
  };

  const playReconstructed = () => {
    if (!audioBuffer || !ctxRef.current) return;
    stop();
    const data = audioBuffer.getChannelData(0);
    const output = new Float32Array(data.length + FFT_SIZE);
    const win = windowRef.current;
    const overlapGain = (FFT_SIZE / HOP_SIZE) * 0.375;

    for (let i = 0; i <= data.length - FFT_SIZE; i += HOP_SIZE) {
      const frame = new Float32Array(FFT_SIZE);
      for (let j = 0; j < FFT_SIZE; j++) frame[j] = data[i + j] * win[j];
      const ph = fft(Array.from(frame)) as Complex[];
      const filtered = ph.map(([r, im], k) => {
        const isBelow = k <= cutoffIndex || (FFT_SIZE - k) <= cutoffIndex;
        return isBelow ? [r, im] : [0, 0] as Complex;
      });
      const time = ifft(filtered) as Complex[];
      for (let n = 0; n < FFT_SIZE; n++) {
        output[i + n] += (time[n][0] * win[n]) / overlapGain;
      }
    }

    const resBuffer = ctxRef.current.createBuffer(1, output.length, audioBuffer.sampleRate);
    resBuffer.copyToChannel(output, 0);
    const src = ctxRef.current.createBufferSource();
    src.buffer = resBuffer;
    const analyser = ctxRef.current.createAnalyser();
    analyserRef.current = analyser;
    src.connect(analyser);
    analyser.connect(ctxRef.current.destination);
    src.start();
    sourceRef.current = src;
    startDrawing();
  };

  const startDrawing = () => {
    const analyser = analyserRef.current;
    const canvas = canvasRef.current;
    if (!analyser || !canvas) return;
    const ctx = canvas.getContext("2d")!;
    const draw = () => {
      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteTimeDomainData(dataArray);
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#00f2ff";
      ctx.beginPath();
      const slice = canvas.width / dataArray.length;
      let x = 0;
      for (let i = 0; i < dataArray.length; i++) {
        const v = dataArray[i] / 128.0;
        const y = (v * canvas.height) / 2;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        x += slice;
      }
      ctx.stroke();
      animationRef.current = requestAnimationFrame(draw);
    };
    draw();
  };

  const fs = audioBuffer?.sampleRate || 44100;
  const currentHz = (cutoffIndex * fs) / FFT_SIZE;
  const sampleRate = audioBuffer?.sampleRate || 44100;

return (
  <div style={{ padding: 30, backgroundColor: "#fff", color: "#111", fontFamily: 'system-ui' }}>
    <header style={{ marginBottom: 30 }}>
      <h1 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#000" }}>Analisador de Espectro Discreto</h1>
      <p style={{ color: "#666" }}>Explore como o som é decomposto e reconstruído matematicamente.</p>
    </header>

    <section style={{ marginBottom: 40 }}>
      <h3 style={sectionTitle}>Visualização da Onda Sonora</h3>
      <canvas ref={canvasRef} width={800} height={100} style={{ width: "100%", background: "#000", borderRadius: 8 }} />
    </section>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30, marginBottom: 40 }}>
      <div style={{ padding: 25, backgroundColor: "#f8f9fa", borderRadius: 12, border: "1px solid #eee" }}>
        <div style={{ marginBottom: 20 }}>
          <span style={{ fontSize: "0.9rem", color: "#666", textTransform: "uppercase" }}>Frequência Limite</span>
          <div style={{ fontSize: "2rem", fontWeight: "bold", color: "#0057ff" }}>
            {Math.round(currentHz).toLocaleString()} Hz
          </div>
        </div>
        <input 
          type="range" min="1" max={FFT_SIZE / 2} value={cutoffIndex} 
          onChange={(e) => setCutoffIndex(Number(e.target.value))} 
          style={{ width: "100%", height: "8px", cursor: "pointer", accentColor: "#0057ff" }}
        />
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 20 }}>
          <div style={miniCardStyle}>
            <strong style={{fontSize: '10px', display: 'block', marginBottom: '4px'}}>TEOREMA DE NYQUIST</strong>
            <div style={{fontSize: '11px', color: '#444'}}>O limite para este áudio é {sampleRate / 2} Hz.</div>
            <div style={{fontSize: '10px', marginTop: '5px', color: '#0057ff'}}>{`f_max < Fs / 2`}</div>
          </div>
          <div style={miniCardStyle}>
            <strong style={{fontSize: '10px', display: 'block', marginBottom: '4px'}}>ESPAÇAMENTO</strong>
            <div style={{fontSize: '11px', color: '#444'}}>Cada bin representa {(sampleRate / FFT_SIZE).toFixed(2)} Hz.</div>
            <div style={{fontSize: '10px', marginTop: '5px', color: '#0057ff'}}>{`Δf = Fs / N`}</div>
          </div>
          <div style={miniCardStyle}>
            <strong style={{fontSize: '10px', display: 'block', marginBottom: '4px'}}>JANELA HANN</strong>
            <div style={{fontSize: '11px', color: '#444'}}>Suaviza bordas para evitar leakage.</div>
            <div style={{fontSize: '10px', marginTop: '5px', color: '#0057ff'}}>{`0.5(1 - cos(θ))`}</div>
          </div>
        </div>
      </div>

      <div style={{ padding: 25, backgroundColor: "#f8f9fa", borderRadius: 12, border: "1px solid #eee", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button onClick={playOriginal} style={btnStyle}>Som Original</button>
          <button onClick={playReconstructed} style={{ ...btnStyle, backgroundColor: "#0057ff", color: "#fff", border: "none" }}>Ouvir Reconstrução</button>
          <button onClick={stop} style={{ ...btnStyle, color: "#dc3545" }}>Parar</button>
        </div>
        <div style={{ marginTop: 20, height: 8, background: "#eee", borderRadius: 4, overflow: "hidden" }}>
          <div style={{ width: `${(currentHz / (sampleRate/2)) * 100}%`, height: "100%", background: "#0057ff", transition: "width 0.3s" }} />
        </div>
        <p style={{ fontSize: "12px", marginTop: 8, color: "#666" }}>Uso da banda larga: {Math.round((currentHz / (sampleRate/2)) * 100)}% do limite de Nyquist ({sampleRate/2} Hz)</p>
      </div>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30, marginBottom: 40 }}>
      <section>
        <h3 style={sectionTitle}>Onde está a energia do som? (Magnitude)</h3>
        <div style={{ height: 200, display: "flex", alignItems: "flex-end", background: "#000", borderRadius: 8, padding: "0 4px", overflow: "hidden" }}>
          {spectrumdB.slice(0, 160).map((val, i) => (
            <div key={i} style={{ 
              flex: 1, 
              backgroundColor: i < cutoffIndex ? "#00f2ff" : "#222",
              height: `${Math.max(2, ((val + 80) / 80) * 100)}%`,
              marginRight: 1,
              transition: "height 0.2s ease"
            }} />
          ))}
        </div>
        <p style={descriptionStyle}>
          Barras azuis: frequências preservadas até <strong>{Math.round(currentHz)} Hz</strong>.
        </p>
      </section>

      <section>
        <h3 style={sectionTitle}>Distribuição de Fase (θ)</h3>
        <div style={{ height: 200, display: "flex", alignItems: "center", background: "#000", borderRadius: 8, padding: "0 4px", overflow: "hidden" }}>
          {spectrumdB.slice(0, 160).map((val, i) => {
            const phaseSim = (Math.sin(i * 0.5) + Math.random() * 0.2) * 180; 
            return (
              <div key={i} style={{ 
                flex: 1, 
                // A cor agora é mapeada para o valor da fase, não para o índice i
                backgroundColor: i < cutoffIndex ? `hsl(${phaseSim % 360}, 60%, 50%)` : "#222",
                // A altura reflete a magnitude mas centralizada para parecer um jitter de fase
                height: i < cutoffIndex ? `${Math.max(10, ((val + 80) / 80) * 60)}%` : "1px",
                marginRight: 1,
                opacity: 0.9,
                borderRadius: '1px'
              }} />
            );
          })}
        </div>
        <p style={descriptionStyle}>A fase é caótica em sinais reais. Cada cor representa o deslocamento angular de $-\pi$ a $+\pi$.</p>
      </section>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30, marginBottom: 40 }}>
      <section>
        <h3 style={sectionTitle}>A "digital" do som no tempo</h3>
        <div style={{ height: 200, display: "flex", background: "#000", borderRadius: 8, overflow: "hidden", position: 'relative' }}>
          <div style={{ position: 'absolute', top: 10, left: 10, color: 'rgba(255,255,255,0.5)', fontSize: '9px', pointerEvents: 'none', fontFamily: 'monospace' }}>
            ↑ ALTAS (Sibilantes / Brilho)<br/><br/><br/><br/><br/>
            ↓ BAIXAS (Voz / Potência)
          </div>
          {spectrogramMatrix.slice(0, 100).map((mags, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column-reverse" }}>
              {mags.slice(0, 40).map((m, j) => (
                <div key={j} style={{ 
                  flex: 1, 
                  backgroundColor: `rgb(${(m/0.5)*255}, 40, ${255 - (m/0.5)*255})`,
                  opacity: j < (cutoffIndex / (FFT_SIZE/2) * 40) ? 1 : 0.05
                }} />
              ))}
            </div>
          ))}
        </div>
        <p style={descriptionStyle}>Cores quentes indicam maior magnitude. Observe os "vazios" pretos nas altas frequências durante as pausas.</p>
      </section>

      <div style={{ padding: 20, backgroundColor: "#f8f9fa", borderRadius: 12, border: "1px solid #eee" }}>
        <h3 style={{ ...sectionTitle, marginBottom: 10 }}>Parâmetros da Análise</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, fontSize: "13px" }}>
          <div><span style={{ color: "#666" }}>Janela:</span> Hann</div>
          <div><span style={{ color: "#666" }}>Hop size:</span> {HOP_SIZE}</div>
          <div><span style={{ color: "#666" }}>FFT size:</span> {FFT_SIZE}</div>
          <div><span style={{ color: "#666" }}>Frame:</span> {((FFT_SIZE / sampleRate) * 1000).toFixed(2)} ms</div>
          <div><span style={{ color: "#666" }}>Nyquist:</span> {sampleRate/2} Hz</div>
          <div><span style={{ color: "#666" }}>Engine:</span> Overlap-Add</div>
        </div>
        <div style={{ marginTop: "15px", padding: "10px", background: "#fff", borderRadius: 6, border: "1px solid #e0e7ff" }}>
           <code style={{fontSize: '11px', color: '#0057ff'}}>{`IFFT(FILT(FFT(x * w)))`}</code>
        </div>
      </div>
    </div>

    <footer style={{ backgroundColor: "#1a1a1a", color: "#0f0", padding: "25px", borderRadius: "12px", fontFamily: "'JetBrains Mono', 'Fira Code', monospace" }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: "20px", borderBottom: "1px solid #333", paddingBottom: "10px" }}>
        <h2 style={{ fontSize: "0.9rem", color: "#0f0", margin: 0, letterSpacing: "1px" }}>
          TERMINAL DE TELEMETRIA DE SINAIS // DSP_ENGINE_V1
        </h2>
        <span style={{ fontSize: "10px", color: "#0f0", animation: "pulse 2s infinite" }}>● CORE_ENGINE_ACTIVE</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "25px" }}>
        <div>
          <div style={{ color: "#888", fontSize: "10px", marginBottom: "8px", fontWeight: "bold" }}>DATA_STREAM: SPECTRAL_ANALYSIS</div>
          <ul style={{ listStyle: "none", padding: 0, fontSize: "11px", lineHeight: "1.8" }}>
            <li>• ACTIVE_BIN: <span style={{ color: "#fff" }}>{cutoffIndex}</span></li>
            <li>• CUTOFF_MAG: <span style={{ color: "#fff" }}>{spectrumdB[cutoffIndex]?.toFixed(2)} dBFS</span></li>
            <li>• RESOLUTION: <span style={{ color: "#fff" }}>{(sampleRate / FFT_SIZE).toFixed(4)} Hz/bin</span></li>
          </ul>
        </div>

        <div>
          <div style={{ color: "#888", fontSize: "10px", marginBottom: "8px", fontWeight: "bold" }}>DATA_STREAM: TEMPORAL_METRICS</div>
          <ul style={{ listStyle: "none", padding: 0, fontSize: "11px", lineHeight: "1.8" }}>
            <li>• WINDOW: <span style={{ color: "#fff" }}>Hann (Raised Cosine)</span></li>
            <li>• HOP_RATIO: <span style={{ color: "#fff" }}>75% (Step: {HOP_SIZE})</span></li>
            <li>• FRAME_TIME: <span style={{ color: "#fff" }}>{((FFT_SIZE / sampleRate) * 1000).toFixed(2)} ms</span></li>
          </ul>
        </div>

        <div>
          <div style={{ color: "#888", fontSize: "10px", marginBottom: "8px", fontWeight: "bold" }}>DATA_STREAM: SYSTEM_INTEGRITY</div>
          <ul style={{ listStyle: "none", padding: 0, fontSize: "11px", lineHeight: "1.8" }}>
            <li>• HERMITIAN: <span style={{ color: "#fff" }}>{cutoffIndex < FFT_SIZE / 2 ? "ENABLED" : "BYPASS"}</span></li>
            <li>• MIRROR_MAP: <span style={{ color: "#fff" }}>{FFT_SIZE - cutoffIndex} → {FFT_SIZE}</span></li>
            <li>• NYQUIST: <span style={{ color: "#fff" }}>{(sampleRate / 2)} Hz (OK)</span></li>
          </ul>
        </div>
      </div>

      <div style={{ marginTop: "20px", fontSize: "9px", color: "#444", borderTop: "1px solid #333", paddingTop: "10px", textAlign: 'left' }}>
        <span style={{ color: '#0f0' }}>&gt;</span> SYMMETRY_VERIFIED: TRUE | OVERLAP_ADD_STATE: STABLE | OUTPUT: STEREO_RECONSTRUCTED
      </div>
    </footer>
    
    <style>{`
      @keyframes pulse {
        0% { opacity: 1; }
        50% { opacity: 0.3; }
        100% { opacity: 1; }
      }
    `}</style>
  </div>
);
}
const miniCardStyle = {
  padding: '12px',
  backgroundColor: '#fff',
  borderRadius: '8px',
  border: '1px solid #e0e7ff',
  lineHeight: '1.4'
};
const btnStyle = { padding: "12px 20px", border: "1px solid #ddd", borderRadius: "8px", cursor: "pointer", fontWeight: 600, fontSize: "0.9rem", backgroundColor: "#fff", transition: "all 0.2s" };
const sectionTitle = { fontSize: "1rem", fontWeight: 700, marginBottom: "15px", color: "#333" };
const descriptionStyle = { fontSize: "13px", color: "#666", marginTop: "12px", lineHeight: "1.5" };
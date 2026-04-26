import { useTranslation } from 'react-i18next';
import 'katex/dist/katex.min.css';
// @ts-ignore
import { BlockMath, InlineMath } from 'react-katex';
import FourierAnalyzer from './components/FourierAnalyzer';
import './i18n/index';
import './App.css';

function App() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLanguage = i18n.language === 'pt-BR' ? 'en-US' : 'pt-BR';
    i18n.changeLanguage(nextLanguage);
  };

  // Lista de seções para o menu de navegação
  const sections = [
    { id: 'introduction', label: t('sections.introduction.title') },
    { id: 'signal_model', label: t('sections.signal_model.title') },
    { id: 'how_it_works', label: t('sections.how_it_works.title') },
    { id: 'phase_and_similarity', label: t('sections.phase_and_similarity.title') },
    { id: 'real_fourier_definition', label: t('sections.real_fourier_definition.title') },
    { id: 'complex_formulation', label: t('sections.complex_formulation.title') },
    { id: 'reconstruction', label: t('sections.reconstruction.title') },
    { id: 'frequency_analysis', label: t('sections.frequency_analysis.title') },
    { id: 'limitations_time', label: t('sections.limitations_time.title') },
    { id: 'digital_domain', label: t('sections.digital_domain.title') },
    { id: 'fft', label: t('sections.fft.title') },
    { id: 'stft', label: t('sections.stft.title') },
    { id: 'spectrogram', label: t('sections.spectrogram.title') },
    { id: 'time_frequency_tradeoff', label: t('sections.time_frequency_tradeoff.title') },
    { id: 'musical_application', label: t('sections.musical_application.title') },
    { id: 'practical_considerations', label: t('sections.practical_considerations.title') },
  ];

  return (
    <div className="app-wrapper">
      {/* Menu lateral fixo */}
      <aside className="sidebar">
        <h2>📘 Conteúdo</h2>
        <nav>
          <ul>
            {sections.map((sec) => (
              <li key={sec.id}>
                <a href={`#${sec.id}`}>{sec.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lang-switch">
          <button onClick={toggleLanguage}>
            {i18n.language === 'pt-BR' ? '🌐 English' : '🌐 Português'}
          </button>
        </div>
      </aside>

      {/* Conteúdo principal */}
      <main className="main-content">
        <header>
          <h1>{t('app_title')}</h1>
        </header>

        {/* INTRODUÇÃO */}
        <section id="introduction">
          <h2>{t('sections.introduction.title')}</h2>
          <p>{t('sections.introduction.definition')}</p>
          <p>{t('sections.introduction.prism_analogy')}</p>
          <p>{t('sections.introduction.intuition')}</p>
          <p>{t('sections.introduction.frequency_meaning')}</p>
          <p>{t('sections.introduction.example')}</p>
          <p>{t('sections.introduction.example_numeric')}</p>
          <p>{t('sections.introduction.frequency_continuous')}</p>
          <p>{t('sections.introduction.frequency_coefficient')}</p>
          <p>{t('sections.introduction.time_vs_frequency')}</p>
        </section>

        {/* MODELAGEM DE SINAIS */}
        <section id="signal_model">
          <h2>{t('sections.signal_model.title')}</h2>
          <figure>
            <img src="img/2/2_1.png" alt="Figura 2.1" />
            <figcaption>{t('captions.figure_2_1')}</figcaption>
          </figure>
          <p>{t('sections.signal_model.analog_signal')} <InlineMath math="f(t)" /></p>
          <p>{t('sections.signal_model.digital_signal')} <InlineMath math="x(n)" /></p>
          <p>{t('sections.signal_model.sampling_definition')} <InlineMath math="x(n)=f(nT)" /></p>
          <p>{t('sections.signal_model.sampling_rate')} <InlineMath math="F_s=\frac{1}{T}" /></p>
          <p>{t('sections.signal_model.waveform')}</p>
          <p>{t('sections.signal_model.sampling_intuition')}</p>
        </section>

        {/* COMO FUNCIONA */}
        <section id="how_it_works">
          <h2>{t('sections.how_it_works.title')}</h2>
          <p>{t('sections.how_it_works.main_idea')}</p>
          <p>{t('sections.how_it_works.prototypes')}</p>
          <p>{t('sections.how_it_works.similarity')}</p>
          <p>{t('sections.how_it_works.frequency_sweep')}</p>
          <p>{t('sections.how_it_works.spectrum')}</p>
          <p>{t('sections.how_it_works.reconstruction')}</p>
          <p>{t('sections.how_it_works.process_overview')}</p>
          <p>{t('sections.how_it_works.process_steps')}</p>
          <p>{t('sections.how_it_works.key_insight')}</p>
        </section>

        {/* FASE E SIMILARIDADE */}
        <section id="phase_and_similarity">
          <h2>{t('sections.phase_and_similarity.title')}</h2>
          <p>{t('sections.phase_and_similarity.phase')}</p>
          <p>{t('sections.phase_and_similarity.phase_importance')}</p>
          <p>{t('sections.phase_and_similarity.phase_problem')}</p>
          <p>{t('sections.phase_and_similarity.phase_optimization')}</p>
          <p>{t('sections.phase_and_similarity.similarity_integral')}</p>
          <p>{t('sections.phase_and_similarity.integral_meaning')}</p>
          <div>
            <BlockMath math="\int f(t)g(t)\,dt" />
          </div>
          <p>{t('sections.phase_and_similarity.integral_intuition')}</p>
          <p>{t('sections.phase_and_similarity.integral_behavior')}</p>
          <p>{t('sections.phase_and_similarity.interpretation')}</p>
          <p>{t('sections.phase_and_similarity.inner_product')}</p>
          <p>{t('sections.phase_and_similarity.core_idea')}</p>
          <figure>
            <img src="img/2/2_2.png" alt="Figura 2.2" />
            <figcaption>{t('captions.figure_2_2')}</figcaption>
          </figure>
          <figure>
            <img src="img/2/2_3.png" alt="Figura 2.3" />
            <figcaption>{t('captions.figure_2_3')}</figcaption>
          </figure>
        </section>

        {/* DEFINIÇÃO REAL */}
        <section id="real_fourier_definition">
          <h2>{t('sections.real_fourier_definition.title')}</h2>
          <p>{t('sections.real_fourier_definition.magnitude')}</p>
          <p>{t('sections.real_fourier_definition.phase_coef')}</p>
          <p>{t('sections.real_fourier_definition.optimization')}</p>
          <p>{t('sections.real_fourier_definition.optimization_process')}</p>
          <p>{t('sections.real_fourier_definition.phase_role')}</p>
          <p>{t('sections.real_fourier_definition.meaning')}</p>
        </section>

        {/* FORMULAÇÃO COMPLEXA */}
        <section id="complex_formulation">
          <h2>{t('sections.complex_formulation.title')}</h2>
          <p>{t('sections.complex_formulation.complex_numbers')}</p>
          <p>{t('sections.complex_formulation.complex_unification')}</p>
          <p>{t('sections.complex_formulation.euler')}</p>
          <p>{t('sections.complex_formulation.fourier_transform')}</p>
          <div>
            <BlockMath math="e^{i\gamma}=\cos(\gamma)+i\sin(\gamma)" />
          </div>
          <div>
            <BlockMath math="F(\omega)=\int f(t)e^{-2\pi i \omega t}\,dt" />
          </div>
          <p>{t('sections.complex_formulation.real_part')}</p>
          <p>{t('sections.complex_formulation.imag_part')}</p>
          <p>{t('sections.complex_formulation.basis_interpretation')}</p>
          <p>{t('sections.complex_formulation.magnitude')} <InlineMath math="|F(\omega)|" /></p>
          <p>{t('sections.complex_formulation.phase')}</p>
          <p>{t('sections.complex_formulation.advantage')}</p>
          <p>{t('sections.complex_formulation.complex_advantage_detail')}</p>
          <p>{t('sections.complex_formulation.big_picture')}</p>
          <figure>
            <img src="img/2/2_4.png" alt="Figura 2.4" />
            <figcaption>{t('captions.figure_2_4')}</figcaption>
          </figure>
        </section>

        {/* RECONSTRUÇÃO */}
        <section id="reconstruction">
          <h2>{t('sections.reconstruction.title')}</h2>
          <p>{t('sections.reconstruction.idea')}</p>
          <div>
            <BlockMath math="f(t)=\int F(\omega)e^{2\pi i \omega t}\,d\omega" />
          </div>
          <p>{t('sections.reconstruction.reconstruction_detail')}</p>
          <p>{t('sections.reconstruction.interpretation')}</p>
          <p>{t('sections.reconstruction.duality')}</p>
          <p>{t('sections.reconstruction.duality_explanation')}</p>
          <p>{t('sections.reconstruction.information')}</p>
        </section>

        {/* ANÁLISE DE FREQUÊNCIA */}
        <section id="frequency_analysis">
          <h2>{t('sections.frequency_analysis.title')}</h2>
          <p>{t('sections.frequency_analysis.fundamental')}</p>
          <p>{t('sections.frequency_analysis.harmonics')}</p>
          <p>{t('sections.frequency_analysis.partials')}</p>
          <p>{t('sections.frequency_analysis.energy_distribution')}</p>
          <p>{t('sections.frequency_analysis.timbre_connection')}</p>
          <figure>
            <img src="img/2/2_5.png" alt="Figura 2.5" />
            <figcaption>{t('captions.figure_2_5')}</figcaption>
          </figure>
        </section>

        {/* LIMITAÇÃO TEMPORAL */}
        <section id="limitations_time">
          <h2>{t('sections.limitations_time.title')}</h2>
          <p>{t('sections.limitations_time.global_analysis')}</p>
          <p>{t('sections.limitations_time.missing_time')}</p>
          <p>{t('sections.limitations_time.example')}</p>
          <p>{t('sections.limitations_time.time_loss_example')}</p>
          <p>{t('sections.limitations_time.time_loss_implication')}</p>
          <p>{t('sections.limitations_time.consequence')}</p>
          <p>{t('sections.limitations_time.core_limitation')}</p>
          <figure>
            <img src="img/2/2_6.png" alt="Figura 2.6" />
            <figcaption>{t('captions.figure_2_6')}</figcaption>
          </figure>
        </section>

        {/* DOMÍNIO DIGITAL */}
        <section id="digital_domain">
          <h2>{t('sections.digital_domain.title')}</h2>
          <p>{t('sections.digital_domain.discretization')}</p>
          <p>{t('sections.digital_domain.sampling_connection')}</p>
          <p>{t('sections.digital_domain.discrete_approximation')}</p>
          <p>{t('sections.digital_domain.riemann_sum')}</p>
          <p>{t('sections.digital_domain.dtft')}</p>
          <p>{t('sections.digital_domain.finite_signal')}</p>
          <p>{t('sections.digital_domain.finite_representation')}</p>
          <p>{t('sections.digital_domain.dft')}</p>
          <div>
            <BlockMath math="X(k)=\sum x(n)e^{-2\pi i kn/N}" />
          </div>
          <p>{t('sections.digital_domain.frequency_mapping')}</p>
          <p>{t('sections.digital_domain.frequency_physical')}</p>
          <p>{t('sections.digital_domain.frequency_formula')}</p>
          <p>{t('sections.digital_domain.nyquist')}</p>
          <div>
            <BlockMath math="F_s/2" />
          </div>
          <p>{t('sections.digital_domain.nyquist_explanation')}</p>
          <p>{t('sections.digital_domain.aliasing')}</p>
          <p>{t('sections.digital_domain.aliasing_mechanism')}</p>
          <p>{t('sections.digital_domain.aliasing_effect')}</p>
          <p>{t('sections.digital_domain.aliasing_intuition')}</p>
          <figure>
            <img src="img/2/2_7.png" alt="Figura 2.7" />
            <figcaption>{t('captions.figure_2_7')}</figcaption>
          </figure>
        </section>

        {/* FFT */}
        <section id="fft">
          <h2>{t('sections.fft.title')}</h2>
          <p>{t('sections.fft.problem')}</p>
          <p>{t('sections.fft.solution')}</p>
          <p>{t('sections.fft.impact')}</p>
          <p>{t('sections.fft.usage')}</p>
        </section>

        {/* STFT */}
        <section id="stft">
          <h2>{t('sections.stft.title')}</h2>
          <p>{t('sections.stft.idea')}</p>
          <p>{t('sections.stft.motivation')}</p>
          <p>{t('sections.stft.window')}</p>
          <p>{t('sections.stft.sliding')}</p>
          <div>
            <BlockMath math="X(m,k)=\sum x(n+mH)w(n)e^{-2\pi i kn/N}" />
          </div>
          <p>{t('sections.stft.m')}</p>
          <p>{t('sections.stft.k')}</p>
          <p>{t('sections.stft.hop_size')}</p>
          <p>{t('sections.stft.window_length')}</p>
          <figure>
            <img src="img/2/2_8.png" alt="Figura 2.8" />
            <figcaption>{t('captions.figure_2_8')}</figcaption>
          </figure>
        </section>

        {/* ESPECTROGRAMA */}
        <section id="spectrogram">
          <h2>{t('sections.spectrogram.title')}</h2>
          <p>{t('sections.spectrogram.definition')}</p>
          <div>
            <BlockMath math="Y(m,k)=|X(m,k)|^2" />
          </div>
          <p>{t('sections.spectrogram.axes')}</p>
          <p>{t('sections.spectrogram.interpretation')}</p>
          <p>{t('sections.spectrogram.visual')}</p>
          <p>{t('sections.spectrogram.insight')}</p>
          <figure>
            <img src="img/2/2_9.png" alt="Figura 2.9" />
            <figcaption>{t('captions.figure_2_9')}</figcaption>
          </figure>
          <figure>
            <img src="img/2/2_10.png" alt="Figura 2.10" />
            <figcaption>{t('captions.figure_2_10')}</figcaption>
          </figure>
        </section>

        {/* TRADE-OFF */}
        <section id="time_frequency_tradeoff">
          <h2>{t('sections.time_frequency_tradeoff.title')}</h2>
          <p>{t('sections.time_frequency_tradeoff.short_window')}</p>
          <p>{t('sections.time_frequency_tradeoff.long_window')}</p>
          <p>{t('sections.time_frequency_tradeoff.tradeoff')}</p>
          <p>{t('sections.time_frequency_tradeoff.reason')}</p>
          <p>{t('sections.time_frequency_tradeoff.resolution_tradeoff_detail')}</p>
          <p>{t('sections.time_frequency_tradeoff.resolution_reason')}</p>
        </section>

        {/* APLICAÇÕES MUSICAIS */}
        <section id="musical_application">
          <h2>{t('sections.musical_application.title')}</h2>
          <p>{t('sections.musical_application.timbre')}</p>
          <p>{t('sections.musical_application.instrument_difference')}</p>
          <p>{t('sections.musical_application.vibrato')}</p>
          <p>{t('sections.musical_application.transients')}</p>
          <p>{t('sections.musical_application.partials_decay')}</p>
        </section>

        {/* CONSIDERAÇÕES PRÁTICAS */}
        <section id="practical_considerations">
          <h2>{t('sections.practical_considerations.title')}</h2>
          <p>{t('sections.practical_considerations.finite_duration')}</p>
          <p>{t('sections.practical_considerations.windowing_leakage')}</p>
          <p>{t('sections.practical_considerations.window_effect')}</p>

          <div className="window-examples">
            <div>
              <InlineMath math="w(n) = 1" />
              <p><small>{t('sections.practical_considerations.rectangular_window')}</small></p>
            </div>
            <div>
              <InlineMath math="w(n) = 0.5 \cdot (1 - \cos(2\pi n / (N-1)))" />
              <p><small>Hann Window</small></p>
            </div>
          </div>

          <p>{t('sections.practical_considerations.better_windows')}</p>
          <p>{t('sections.practical_considerations.window_comparison')}</p>
          <p>{t('sections.practical_considerations.redundancy')}</p>
          <p>{t('sections.practical_considerations.half_spectrum')}</p>
        </section>
        
        <section id="fourier_analyzer">
          <h2>Análise Real com FFT</h2>
          <p>
            Aqui analisamos um áudio real e mostramos as frequências mais fortes
            ordenadas por magnitude.
          </p>

          <FourierAnalyzer />
        </section>
      </main>
    </div>
  );
}

export default App;
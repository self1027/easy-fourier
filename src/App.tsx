import { useTranslation } from 'react-i18next';
import 'katex/dist/katex.min.css';
import { BlockMath, InlineMath } from 'react-katex';
import './i18n/index';

function App() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLanguage = i18n.language === 'pt-BR' ? 'en-US' : 'pt-BR';
    i18n.changeLanguage(nextLanguage);
  };
  
  return (
    <main>
      <div>
        <button onClick={toggleLanguage}>
          {i18n.language === 'pt-BR' ? 'English' : 'Português'}
        </button>
      </div>

      <header>
        <h1>{t('app_title')}</h1>
      </header>

      <section>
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

      <section>
        <h2>{t('sections.signal_model.title')}</h2>
        <figure>
          <img src="img/2/2_1.png" alt="Figure 2.1" />
          <figcaption>{t('captions.figure_2_1')}</figcaption>
        </figure>
        <p>{t('sections.signal_model.analog_signal')} <InlineMath math="f(t)" /></p>
        <p>{t('sections.signal_model.digital_signal')} <InlineMath math="x(n)" /></p>
        <p>{t('sections.signal_model.sampling_definition')} <InlineMath math="x(n)=f(nT)" /></p>
        <p>{t('sections.signal_model.sampling_rate')} <InlineMath math="F_s=\frac{1}{T}" /></p>
        <p>{t('sections.signal_model.waveform')}</p>
        <p>{t('sections.signal_model.sampling_intuition')}</p>
      </section>

      <section>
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

      <section>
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
          <img src="img/2/2_2.png" alt="Figure 2.2" />
          <figcaption>{t('captions.figure_2_2')}</figcaption>
        </figure>
        <figure>
          <img src="img/2/2_3.png" alt="Figure 2.3" />
          <figcaption>{t('captions.figure_2_3')}</figcaption>
        </figure>
      </section>

      <section>
        <h2>{t('sections.real_fourier_definition.title')}</h2>
        <p>{t('sections.real_fourier_definition.magnitude')}</p>
        <p>{t('sections.real_fourier_definition.phase_coef')}</p>
        <p>{t('sections.real_fourier_definition.optimization')}</p>
        <p>{t('sections.real_fourier_definition.optimization_process')}</p>
        <p>{t('sections.real_fourier_definition.phase_role')}</p>
        <p>{t('sections.real_fourier_definition.meaning')}</p>
      </section>

      <section>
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
          <img src="img/2/2_4.png" alt="Figure 2.4" />
          <figcaption>{t('captions.figure_2_4')}</figcaption>
        </figure>
      </section>

      <section>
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

      <section>
        <h2>{t('sections.frequency_analysis.title')}</h2>
        <p>{t('sections.frequency_analysis.fundamental')}</p>
        <p>{t('sections.frequency_analysis.harmonics')}</p>
        <p>{t('sections.frequency_analysis.partials')}</p>
        <p>{t('sections.frequency_analysis.energy_distribution')}</p>
        <p>{t('sections.frequency_analysis.timbre_connection')}</p>
        <figure>
          <img src="img/2/2_5.png" alt="Figure 2.5" />
          <figcaption>{t('captions.figure_2_5')}</figcaption>
        </figure>
      </section>

      <section>
        <h2>{t('sections.limitations_time.title')}</h2>
        <p>{t('sections.limitations_time.global_analysis')}</p>
        <p>{t('sections.limitations_time.missing_time')}</p>
        <p>{t('sections.limitations_time.example')}</p>
        <p>{t('sections.limitations_time.time_loss_example')}</p>
        <p>{t('sections.limitations_time.time_loss_implication')}</p>
        <p>{t('sections.limitations_time.consequence')}</p>
        <p>{t('sections.limitations_time.core_limitation')}</p>
        <figure>
          <img src="img/2/2_6.png" alt="Figure 2.6" />
          <figcaption>{t('captions.figure_2_6')}</figcaption>
        </figure>
      </section>

      <section>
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
          <img src="img/2/2_7.png" alt="Figure 2.7" />
          <figcaption>{t('captions.figure_2_7')}</figcaption>
        </figure>
      </section>

      <section>
        <h2>{t('sections.fft.title')}</h2>
        <p>{t('sections.fft.problem')}</p>
        <p>{t('sections.fft.solution')}</p>
        <p>{t('sections.fft.impact')}</p>
        <p>{t('sections.fft.usage')}</p>
      </section>

      <section>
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
          <img src="img/2/2_8.png" alt="Figure 2.8" />
          <figcaption>{t('captions.figure_2_8')}</figcaption>
        </figure>
      </section>

      <section>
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
          <img src="img/2/2_9.png" alt="Figure 2.9" />
          <figcaption>{t('captions.figure_2_9')}</figcaption>
        </figure>
        <figure>
          <img src="img/2/2_10.png" alt="Figure 2.10" />
          <figcaption>{t('captions.figure_2_10')}</figcaption>
        </figure>
      </section>

      <section>
        <h2>{t('sections.time_frequency_tradeoff.title')}</h2>
        <p>{t('sections.time_frequency_tradeoff.short_window')}</p>
        <p>{t('sections.time_frequency_tradeoff.long_window')}</p>
        <p>{t('sections.time_frequency_tradeoff.tradeoff')}</p>
        <p>{t('sections.time_frequency_tradeoff.reason')}</p>
        <p>{t('sections.time_frequency_tradeoff.resolution_tradeoff_detail')}</p>
        <p>{t('sections.time_frequency_tradeoff.resolution_reason')}</p>
      </section>

      <section>
        <h2>{t('sections.musical_application.title')}</h2>
        <p>{t('sections.musical_application.timbre')}</p>
        <p>{t('sections.musical_application.instrument_difference')}</p>
        <p>{t('sections.musical_application.vibrato')}</p>
        <p>{t('sections.musical_application.transients')}</p>
        <p>{t('sections.musical_application.partials_decay')}</p>
      </section>

      <section>
        <h2>{t('sections.practical_considerations.title')}</h2>
        <p>{t('sections.practical_considerations.finite_duration')}</p>
        <p>{t('sections.practical_considerations.windowing_leakage')}</p>
        <p>{t('sections.practical_considerations.window_effect')}</p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', margin: '20px 0' }}>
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

      <div>
        <div>
          <button>{t('controls.upload_audio')}</button>
          <button>{t('controls.play')}</button>
          <button>{t('controls.pause')}</button>
          <button>{t('controls.reset')}</button>
        </div>
        <div>
          <button>{t('controls.add_frequencies')}</button>
          <span>{t('controls.current_frequencies_label')}</span>
        </div>
        <p><small>{t('controls.processing_realtime')}</small></p>
      </div>
    </main>
  );
};

export default App;
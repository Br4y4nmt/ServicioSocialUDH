import React, { useState } from 'react';
import ArrowRightIcon from '../../../hooks/componentes/Icons/ArrowRightIcon';
import './ProcessSection.css';

function ProcessSection({ processSteps }) {
	const [index, setIndex] = useState(0);
	const [showGuide, setShowGuide] = useState(false);
	const current = processSteps[index];
	const last = index === processSteps.length - 1;

	return (
		<section className="ssu-process" aria-labelledby="process-title">
			<div className="ssu-process-head">
				<div>
					<div className="landing-program-label">Proceso de participación</div>
					<h2 id="process-title">¿Cómo participar?</h2>
				</div>
				<button type="button" aria-controls="process-guide" aria-expanded={showGuide}
					onClick={() => setShowGuide(!showGuide)}>
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
						<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14" />
					</svg>
					{showGuide ? 'Volver al paso a paso' : 'Ver guía completa'}
				</button>
			</div>
			<ol id="process-guide" hidden={!showGuide}>
				{processSteps.map(step => (
					<li key={step.number}>
						<span aria-hidden="true">{step.number}</span>
						<div><h3>{step.title}</h3><p>{step.description}</p></div>
					</li>
				))}
			</ol>
			<div hidden={showGuide}>
				<div className="ssu-stages" role="group" aria-label="Selecciona un paso">
					{processSteps.map((step, i) => (
						<button type="button" key={step.number} aria-pressed={index === i} onClick={() => setIndex(i)}>
							<span>{step.number}</span>{step.label}
						</button>
					))}
				</div>
				<div className="ssu-stage">
					<div className="ssu-stage-copy">
						<div aria-live="polite" aria-atomic="true">
							<div className="ssu-counter">Paso {current.number} de {processSteps.length}</div>
							<h3>{current.title}</h3>
							<p>{current.description}</p>
						</div>
						<div className="ssu-stage-actions">
							<button type="button" disabled={!index} onClick={() => setIndex(index - 1)} aria-label="Paso anterior">
								<ArrowRightIcon width={20} height={20} />
							</button>
							<button type="button" onClick={() => setIndex(last ? 0 : index + 1)}>
								{last ? 'Volver al inicio' : 'Siguiente paso'} <ArrowRightIcon width={18} height={18} />
							</button>
						</div>
					</div>
					<div className="ssu-stage-photo">
						<img key={current.image} src={current.image} alt="" loading="lazy" />
					</div>
				</div>
			</div>
		</section>
	);
}

export default ProcessSection;

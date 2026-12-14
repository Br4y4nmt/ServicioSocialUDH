import React, { useState } from 'react';

function ServiceBenefitsSection({ serviceBenefitsItems, renderServiceBenefitsIcon }) {
	const [selected, setSelected] = useState(serviceBenefitsItems[0].id);
	const [expanded, setExpanded] = useState(true);

	function toggle(id) {
		setExpanded(id !== selected || !expanded);
		setSelected(id);
	}

	return (
		<section className="landing-benefit-showcase" id="beneficios" aria-labelledby="benefits-title">
			<div className="benefit-layout">
				<div>
					<div className="landing-program-label">Beneficios</div>
					<h2 id="benefits-title">¿A quién beneficia?</h2>
				</div>
				<p className="benefit-intro">
					El servicio social reúne a estudiantes, docentes y vecinos en proyectos que fortalecen el aprendizaje y el bienestar de la comunidad.
				</p>
				<div className="benefit-photos">
					{serviceBenefitsItems.map(({ id, alt }) => (
						<img key={id} src={`/images/beneficios-${id}.jpg`} alt={alt} aria-hidden={selected !== id} />
					))}
				</div>
				<div className="benefit-accordion">
					{serviceBenefitsItems.map(({ id, title, icon, description, points }) => {
						const open = selected === id && expanded;
						return (
							<div className="benefit-entry" key={id}>
								<h3>
									<button type="button" aria-expanded={open} aria-controls={`benefit-${id}`} onClick={() => toggle(id)}>
										<span aria-hidden="true">{renderServiceBenefitsIcon(icon)}</span>
										{title}
										<span className="benefit-toggle" aria-hidden="true" />
									</button>
								</h3>
								<div className="benefit-panel" id={`benefit-${id}`} aria-hidden={!open}>
									<div>
										<p>{description}</p>
										<ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
									</div>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}

export default ServiceBenefitsSection;

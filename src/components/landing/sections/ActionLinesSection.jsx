import React from 'react';
import './ActionLinesSection.css';

function ActionLinesSection({ actionLineItems }) {
	return (
		<section className="ssu-lines" id="lineas-accion" aria-labelledby="lines-title">
			<div className="ssu-lines-inner">
				<div className="ssu-lines-header">
					<div>
						<div className="landing-program-label">Áreas de participación</div>
						<h2 id="lines-title">Líneas de acción</h2>
					</div>
					<p>Conoce las seis áreas del servicio social y descubre cómo aportar a tu comunidad desde tu carrera.</p>
				</div>
				<ol className="ssu-lines-list">
					{actionLineItems.map(({ title, description }) => (
						<li key={title}>
							<h3>{title}</h3>
							<p>{description}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}

export default ActionLinesSection;

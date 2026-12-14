import React from 'react';
import ArrowRightIcon from '../../../hooks/componentes/Icons/ArrowRightIcon';
import AnimatedSection from '../AnimatedSection';

function ImportanceSection({ importanceItems, renderImportanceIcon }) {
	return (
		<AnimatedSection>
			<section className="landing-participation" id="importancia" aria-labelledby="participation-title">
				<div className="landing-importance-container">
					<div className="landing-importance-heading">
						<div>
							<h2 id="participation-title">¿Por qué participar en el Servicio Social Universitario?</h2>
							<p>El Servicio Social Universitario fortalece tu formación académica y te permite trabajar con la comunidad para resolver problemas de tu entorno.</p>
							<a href="/login">
								Ingresar a la plataforma <ArrowRightIcon width={19} height={19} />
							</a>
						</div>
						<div className="landing-participation-frame">
							<div>
								<img src="/images/servicio-social-alfabetizacion-digital.jpg" alt="Estudiantes de la UDH enseñan a usar computadoras en un taller comunitario" />
							</div>
						</div>
					</div>
					<div className="landing-importance-grid">
						{importanceItems.map(({ title, description, icon }) => (
							<article key={title}>
								<span aria-hidden="true">{renderImportanceIcon(icon)}</span>
								<div>
									<h3>{title}</h3>
									<p>{description}</p>
								</div>
							</article>
						))}
					</div>
				</div>
			</section>
		</AnimatedSection>
	);
}

export default ImportanceSection;

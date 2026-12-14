import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const highlights = [
	{
		title: 'Formación práctica',
		description: 'Aplica tus conocimientos en situaciones reales y fortalece tu experiencia profesional.',
		icon: 'M2 9 12 4l10 5-10 5L2 9Zm4 2v6q6 5 12 0v-6m4-2v7',
	},
	{
		title: 'Compromiso social',
		description: 'Contribuye al bienestar de tu comunidad y desarrolla tu responsabilidad ciudadana.',
		icon: 'M12 21 4 13C-2 7 6 0 12 6c6-6 14 1 8 7Z',
	},
	{
		title: 'Gestión digital',
		description: 'Gestiona tus documentos, consulta tu progreso y obtén tu constancia digital.',
		icon: 'M3 4h18v13H3zM12 17v3m-4 0h8M9 10l2 2 4-4',
	},
];

function ProgramSection() {
	const reduceMotion = useReducedMotion();

	return (
		<section className="landing-program" id="programa" aria-labelledby="program-title">
			<div className="landing-program-grid">
				<div>
					<div className="landing-program-label">Sobre el programa</div>
					<h2 id="program-title">¿Qué es el servicio social universitario?</h2>
				</div>
				<p className="landing-program-intro">
					Es un programa formativo y obligatorio de la Universidad de Huánuco que conecta tu formación profesional con las necesidades de la comunidad.
				</p>
				<div className="landing-program-photo">
					<img src="/images/taller-comunitario-udh.jpg" alt="Dos estudiantes de la UDH revisan un mapa del barrio con dos vecinos" />
				</div>
				<ol className="landing-program-cards">
					{highlights.map(({ title, description, icon }, index) => (
						<motion.li
							key={title}
							initial={reduceMotion ? false : { opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.15 }}
							transition={{ duration: 0.4, delay: index * 0.1 }}
						>
							<span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
							<div>
								<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
									<path d={icon} />
								</svg>
								<h3>{title}</h3>
								<p>{description}</p>
							</div>
						</motion.li>
					))}
				</ol>
			</div>
		</section>
	);
}

export default ProgramSection;

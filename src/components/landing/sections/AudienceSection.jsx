import React from 'react';
import './AudienceSection.css';

function AudienceSection({ audienceItems, renderAudienceIcon }) {
	return (
		<section className="ssu-audience" aria-labelledby="audience-title">
			<div className="ssu-audience-inner">
				<div className="ssu-audience-heading">
					<div>
						<div className="landing-program-label">Comunidad universitaria</div>
						<h2 id="audience-title">¿Para quién es esta plataforma?</h2>
					</div>
					
				</div>
				<div className="ssu-profiles">
					{audienceItems.map(({ title, image, icon, description, points }) => (
						<article key={icon}>
							<img src={image} alt="" width="1024" height="508" loading="lazy" />
							<div className="ssu-profile-body">
								<span className="ssu-profile-icon" aria-hidden="true">{renderAudienceIcon(icon)}</span>
								<h3>{title}</h3>
								<p>{description}</p>
								<ul>
									{points.map(point => <li key={point}>{point}</li>)}
								</ul>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

export default AudienceSection;

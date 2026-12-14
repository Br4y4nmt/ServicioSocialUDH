import React, { useState } from 'react';
import ArrowRightIcon from '../../../hooks/componentes/Icons/ArrowRightIcon';
import GalleryModal from '../../modals/GalleryModal';
import './GallerySection.css';

function GallerySection({ galleryItems }) {
	const [selected, setSelected] = useState(null);

	return (
		<section className="ssu-gallery" id="galeria" aria-labelledby="gallery-title">
			<div className="ssu-gallery-inner">
				<div className="ssu-gallery-head">
					<div>
						<div className="landing-program-label">Galería</div>
						<h2 id="gallery-title">Estudiantes en acción</h2>
					</div>

				</div>
				<div className="ssu-gallery-mosaic">
					{galleryItems.map((item, index) => (
						<button key={item.image} type="button" aria-haspopup="dialog"
							aria-label={`Ver actividad: ${item.title}`} onClick={() => setSelected(index)}>
							<img src={item.image} alt={item.alt} loading="lazy" />
							<span className="ssu-gallery-caption">
								{index === 0 && <span className="ssu-gallery-category">{item.badge}</span>}
								{item.title}
							</span>
							<span className="ssu-gallery-arrow" aria-hidden="true">
								<ArrowRightIcon width={18} height={18} />
							</span>
						</button>
					))}
				</div>
				{selected !== null && (
					<GalleryModal items={galleryItems} initialIndex={selected} onClose={() => setSelected(null)} />
				)}
			</div>
		</section>
	);
}

export default GallerySection;

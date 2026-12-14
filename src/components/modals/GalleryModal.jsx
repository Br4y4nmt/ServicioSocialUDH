import React, { useLayoutEffect, useRef, useState } from 'react';
import ArrowRightIcon from '../../hooks/componentes/Icons/ArrowRightIcon';
import './GalleryModal.css';

function GalleryModal({ items, initialIndex, onClose }) {
	const dialog = useRef(null);
	const content = useRef(null);
	const [index, setIndex] = useState(initialIndex);
	const item = items[index];

	useLayoutEffect(() => {
		const modal = dialog.current;
		const overflow = document.body.style.overflow;
		modal.showModal();
		document.body.style.overflow = 'hidden';
		return () => {
			modal.close();
			document.body.style.overflow = overflow;
		};
	}, []);

	function move(step) {
		setIndex(current => (current + step + items.length) % items.length);
		content.current.scrollTop = 0;
	}

	function handleKeys(event) {
		if (event.key === 'ArrowLeft') move(-1);
		if (event.key === 'ArrowRight') move(1);
	}

	return (
		<dialog className="gallery-dialog" ref={dialog} aria-labelledby="gallery-activity-title"
			onCancel={onClose} onKeyDown={handleKeys}
			onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
			<div className="gallery-dialog-layout">
				<button type="button" className="gallery-dialog-close" onClick={onClose} aria-label="Cerrar galería">
					<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
						<path d="M6 6l12 12M18 6 6 18" />
					</svg>
				</button>
				<div className="gallery-dialog-scroll" ref={content}>
					<div className="gallery-dialog-photo">
						<img key={item.image} src={item.image} alt={item.alt} />
					</div>
					<div className="gallery-dialog-copy" aria-live="polite" aria-atomic="true">
						<div className="landing-program-label">{item.badge}</div>
						<h3 id="gallery-activity-title">{item.title}</h3>
						<p>{item.description}</p>
						<h4>Actividades principales</h4>
						<ul>
							{item.bullets.map(point => (
								<li key={point}>
									<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
										<circle cx="10" cy="10" r="10" fill="#e3f6f1" />
										<path d="m6 10 3 3 5-6" stroke="#08776e" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
									</svg>
									{point}
								</li>
							))}
						</ul>
					</div>
				</div>
				<div className="gallery-dialog-controls">
					<span>{String(index + 1).padStart(2, '0')} de {String(items.length).padStart(2, '0')}</span>
					<div className="gallery-dialog-track" aria-hidden="true">
						<div style={{ width: ((index + 1) / items.length) * 100 + '%' }} />
					</div>
					<button type="button" aria-label="Actividad anterior" onClick={() => move(-1)}>
						<ArrowRightIcon width={20} height={20} />
					</button>
					<button type="button" aria-label="Actividad siguiente" onClick={() => move(1)}>
						<ArrowRightIcon width={20} height={20} />
					</button>
				</div>
			</div>
		</dialog>
	);
}

export default GalleryModal;

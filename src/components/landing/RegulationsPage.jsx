import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { obtenerUrlDocumento } from '../../utils/documentosOficiales';
import ArrowRightIcon from '../../hooks/componentes/Icons/ArrowRightIcon';
import './RegulationsPage.css';

const titles = ['Reglamento General de Estudios', 'Reglamento Oficial del Servicio Social'];

function RegulationsPage() {
	const [documents, setDocuments] = useState([]);
	const [status, setStatus] = useState('loading');

	useEffect(() => {
		const previousTitle = document.title;
		document.title = 'Reglamentos | Servicio Social UDH';
		window.scrollTo(0, 0);
		return () => { document.title = previousTitle; };
	}, []);

	useEffect(() => {
		if (status !== 'loading') return;
		const controller = new AbortController();
		axios.get('/api/documentos-oficiales/reglamentos-publicos', {
			baseURL: process.env.REACT_APP_API_URL || axios.defaults.baseURL,
			signal: controller.signal
		}).then(({ data }) => {
			if (controller.signal.aborted) return;
			if (!Array.isArray(data)) throw new Error('Respuesta inesperada');
			setDocuments(data);
			setStatus('ready');
		}).catch(() => {
			if (!controller.signal.aborted) setStatus('error');
		});
		return () => controller.abort();
	}, [status]);

	return (
		<div className="udh-regulations">
			<header className="udh-reg-bar">
				<div>
					<Link to="/" aria-label="Inicio de Servicio Social UDH"><img src="/images/logoudh.png" alt="Universidad de Huánuco" /></Link>
					<Link to="/"><ArrowRightIcon width={17} height={17} /> Volver al inicio</Link>
				</div>
			</header>
			<main className="udh-reg-content">
				<div className="landing-program-label">Servicio Social Universitario</div>
				<h1>Reglamentos</h1>
				<p>Consulta los documentos oficiales de la Universidad de Huánuco. Cada PDF se abre en una pestaña nueva.</p>
				<ul aria-busy={status === 'loading'}>
					{titles.map(title => {
						const file = documents.find(doc => doc.titulo === title)?.ruta_archivo;
						return (
							<li key={title}>
								<span className="udh-reg-file" aria-hidden="true">
									<svg width="28" height="32" viewBox="0 0 28 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
										<path d="M4 2h12l8 8v20H4zM16 2v8h8" />
									</svg>
									<span>PDF</span>
								</span>
								<h2>{title}</h2>
								{file ? (
									<a href={obtenerUrlDocumento(file)} target="_blank" rel="noopener noreferrer" aria-label={`Ver PDF de ${title}`}>
										Ver PDF <ArrowRightIcon width={17} height={17} />
									</a>
								) : status !== 'error' && (
									<span className="udh-reg-status">{status === 'loading' ? 'Consultando…' : 'No disponible'}</span>
								)}
							</li>
						);
					})}
				</ul>
				{status === 'error' && (
					<div role="alert">No se pudo consultar el catálogo de documentos.
						<button type="button" onClick={() => setStatus('loading')}>Reintentar</button>
					</div>
				)}
			</main>
		</div>
	);
}

export default RegulationsPage;

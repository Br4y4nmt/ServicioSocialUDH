import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { obtenerUrlDocumento } from '../../utils/documentosOficiales';
import ArrowRightIcon from '../../hooks/componentes/Icons/ArrowRightIcon';
import './RegulationsPage.css';

const titles = ['Reglamento General de Estudios', 'Reglamento Oficial del Servicio Social'];

function PdfReader({ title, file, expanded, onExpand }) {
	const [url, setUrl] = useState('');
	const [error, setError] = useState(false);
	const [attempt, setAttempt] = useState(0);

	useEffect(() => {
		const controller = new AbortController();
		let objectUrl;
		setError(false);
		axios.get(obtenerUrlDocumento(file), {
			responseType: 'blob',
			signal: controller.signal
		}).then(async ({ data }) => {
			const header = await data.slice(0, 1024).text();
			if (!header.includes('%PDF-')) throw new Error('PDF inválido');
			if (controller.signal.aborted) return;
			objectUrl = URL.createObjectURL(data.slice(0, data.size, 'application/pdf'));
			setUrl(objectUrl);
		}).catch(() => {
			if (!controller.signal.aborted) setError(true);
		});
		return () => {
			controller.abort();
			if (objectUrl) URL.revokeObjectURL(objectUrl);
		};
	}, [file, attempt]);

	if (error) return (
		<div className="udh-reg-message" role="alert">
			No se pudo cargar el PDF.
			<button onClick={() => setAttempt(n => n + 1)}>Reintentar</button>
		</div>
	);
	if (!url) return <div className="udh-reg-message" role="status">Cargando PDF…</div>;

	return (
		<>
			<div className="udh-reg-tools">
				<a href={url} download={title + '.pdf'} aria-label={`Descargar ${title}`} title="Descargar PDF">
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></svg>
				</a>
				<button type="button" onClick={onExpand} aria-pressed={expanded}
					aria-label={`${expanded ? 'Reducir' : 'Ampliar'} ${title}`} title={expanded ? 'Reducir' : 'Ampliar'}>
					<svg viewBox="0 0 24 24" aria-hidden="true">
						<path d={expanded ? 'M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6' : 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6'} />
					</svg>
				</button>
			</div>
			<iframe title={title} src={url + '#navpanes=0&view=FitH'} />
		</>
	);
}

function RegulationsPage() {
	const [documents, setDocuments] = useState([]);
	const [status, setStatus] = useState('loading');
	const [expanded, setExpanded] = useState(null);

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
				<p>Consulta y descarga los documentos oficiales de la Universidad de Huánuco.</p>
				{status === 'error' ? (
					<div className="udh-reg-message" role="alert">No se pudo consultar el catálogo de documentos.
						<button onClick={() => setStatus('loading')}>Reintentar</button>
					</div>
				) : (
					<div className="udh-reg-readers">
						{titles.map(title => {
							const file = documents.find(doc => doc.titulo === title)?.ruta_archivo;
							return (
								<section key={title} className="udh-reg-reader" aria-label={title}
									hidden={expanded !== null && expanded !== title}>
									<h2><span>PDF</span>{title}</h2>
									{file ? (
										<PdfReader key={file} title={title} file={file} expanded={expanded === title}
											onExpand={() => setExpanded(expanded ? null : title)} />
									) : (
										<div className="udh-reg-message" role="status">
											{status === 'loading' ? 'Consultando documentos…' : 'Documento no disponible'}
										</div>
									)}
								</section>
							);
						})}
					</div>
				)}
			</main>
		</div>
	);
}

export default RegulationsPage;

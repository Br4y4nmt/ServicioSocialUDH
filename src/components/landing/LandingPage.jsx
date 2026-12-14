import React, { Suspense, lazy, useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './LandingPage.css';
import Snowfall from './Snowfall';

import MenuIcon from '../../hooks/componentes/Icons/MenuIcon';
import PhoneIcon from '../../hooks/componentes/Icons/PhoneIcon';
import MapPinIcon from '../../hooks/componentes/Icons/MapPinIcon';
import MailIcon from '../../hooks/componentes/Icons/MailIcon';
import FacebookIcon from '../../hooks/componentes/Icons/FacebookIcon';
import InstagramIcon from '../../hooks/componentes/Icons/InstagramIcon';
import TwitterIcon from '../../hooks/componentes/Icons/TwitterIcon';
import UsersIcon from '../../hooks/componentes/Icons/UsersIcon';
import SocialServiceIcon  from "../../hooks/componentes/Icons/SocialServiceIcon";
import SupervisorCheckIcon from '../../hooks/componentes/Icons/SupervisorCheckIcon';
import AcademicManagementIcon from '../../hooks/componentes/Icons/AcademicManagementIcon';
import FacultyIcon from '../../hooks/componentes/Icons/FacultyIcon';
import TrackingCheckIcon from '../../hooks/componentes/Icons/TrackingCheckIcon';
import ImpersonateIcon from '../../hooks/componentes/Icons/ImpersonateIcon';
import useInView from './hooks/useInView';
import PageSkeleton from '../loaders/PageSkeleton';

function WhatsAppIcon() {
	return (
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
			<path d="M20.52 3.48A11.81 11.81 0 0 0 12.02 0C5.4 0 0 5.4 0 12.02c0 2.12.55 4.18 1.6 6.01L0 24l6.17-1.61a12 12 0 0 0 5.85 1.49h.01c6.62 0 12.02-5.4 12.02-12.02 0-3.21-1.25-6.23-3.53-8.4ZM12.03 22.1h-.01a10.1 10.1 0 0 1-5.14-1.41l-.37-.22-3.66.96.98-3.57-.24-.38a10.07 10.07 0 0 1-1.54-5.44C2.04 6.6 6.62 2.02 12.02 2.02c2.7 0 5.24 1.05 7.14 2.95a9.98 9.98 0 0 1 2.96 7.06c0 5.4-4.58 10.07-10.09 10.07Zm5.53-7.56c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.96 1.18-.18.2-.36.22-.66.07-.3-.15-1.27-.47-2.42-1.5-.89-.8-1.5-1.8-1.68-2.1-.18-.3-.02-.46.13-.61.14-.14.3-.36.45-.54.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.64-.94-2.25-.25-.6-.5-.52-.68-.53h-.58c-.2 0-.53.07-.8.38-.27.3-1.05 1.02-1.05 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.22 5.1 4.51.71.31 1.27.5 1.7.64.72.23 1.37.2 1.88.12.57-.09 1.78-.73 2.03-1.44.25-.7.25-1.31.18-1.44-.07-.13-.27-.2-.57-.35Z"/>
		</svg>
	);
}

function FloatingWhatsAppButton({ showButton }) {
	if (!showButton) return null;

	return (
		<a
			href="https://wa.me/51952072469?text=Hola%2C%20necesito%20resolver%20algunas%20dudas%20sobre%20el%20servicio%20social%20universitario"
			target="_blank"
			rel="noopener noreferrer"
			className="landing-whatsapp-float"
			aria-label="Contactar por WhatsApp"
		>
			<WhatsAppIcon />
		</a>
	);
}

const HeroSection = lazy(() => import('./sections/HeroSection'));
const ProgramSection = lazy(() => import('./sections/ProgramSection'));
const ImportanceSection = lazy(() => import('./sections/ImportanceSection'));
const ServiceBenefitsSection = lazy(() => import('./sections/ServiceBenefitsSection'));
const ProcessSection = lazy(() => import('./sections/ProcessSection'));
const ActionLinesSection = lazy(() => import('./sections/ActionLinesSection'));
const GallerySection = lazy(() => import('./sections/GallerySection'));
const IndicatorsSection = lazy(() => import('./sections/IndicatorsSection'));
const AudienceSection = lazy(() => import('./sections/AudienceSection'));
const SmartDocsSection = lazy(() => import('./sections/SmartDocsSection'));
const FaqSection = lazy(() => import('./sections/FaqSection'));
const ContactSection = lazy(() => import('./sections/ContactSection'));


const navLinks = [
	{ href: '#inicio-principal', label: 'Inicio' },
	{ href: '#programa', label: 'Sobre Programa' },
	{ href: '#beneficios', label: 'Beneficios' },
	{ href: '#proceso', label: 'Proceso' },
	{ href: '#galeria', label: 'Galeria' },
	{ href: '#contacto-info', label: 'Contacto' }
];
		
const importanceItems = [
	{
		title: 'Impacto social',
		description: 'Ayudas a mejorar la vida de tu comunidad con proyectos que responden a necesidades locales.',
		icon: 'heart'
	},
	{
		title: 'Formación profesional',
		description: 'Pones en práctica lo aprendido y desarrollas habilidades para tu futuro laboral.',
		icon: 'book'
	},
	{
		title: 'Compromiso ciudadano',
		description: 'Aprendes a escuchar, a trabajar en equipo y a asumir responsabilidades con tu comunidad.',
		icon: 'users'
	}
];

const serviceBenefitsItems = [
	{
		id: 'estudiantes',
		title: 'Para estudiantes',
		description: 'Aplica lo aprendido en tu carrera mientras colaboras en proyectos de tu comunidad.',
		points: ['Experiencia práctica', 'Trabajo en equipo', 'Compromiso social'],
		alt: 'Dos estudiantes llevan libros a una escuela.',
		icon: 'users'
	},
	{
		id: 'docentes',
		title: 'Para docentes y supervisores',
		description: 'Acompaña a los estudiantes y evalúa cómo aplican sus conocimientos en cada actividad.',
		points: ['Seguimiento de avances', 'Revisión de evidencias', 'Orientación personalizada'],
		alt: 'Una docente revisa el plan de trabajo con dos estudiantes.',
		icon: 'book'
	},
	{
		id: 'universidad',
		title: 'Para la universidad',
		description: 'La UDH conecta la formación académica con las necesidades de la región.',
		points: ['Proyección social', 'Vínculos con organizaciones locales', 'Participación universitaria'],
		alt: 'Grupo de estudiantes en un campus universitario.',
		icon: 'award'
	},
	{
		id: 'comunidad',
		title: 'Para la comunidad',
		description: 'Los vecinos trabajan junto a los estudiantes en iniciativas que responden a sus prioridades.',
		points: ['Apoyo educativo', 'Promoción de la salud', 'Cuidado del ambiente'],
		alt: 'Una vecina y un estudiante sostienen un semillero en un huerto.',
		icon: 'heart'
	}
];

const processSteps = [
	{
		number: '01',
		label: 'Infórmate',
		title: 'Conoce el servicio social universitario',
		description: 'Revisa los objetivos del programa y los requisitos de tu carrera. Explora las líneas de acción para identificar dónde te gustaría colaborar.',
		image: '/images/servicio-social-udh.jpg'
	},
	{
		number: '02',
		label: 'Accede',
		title: 'Ingresa a la plataforma',
		description: 'Usa tus datos institucionales para iniciar sesión. Completa tu perfil y verifica que tus datos de contacto estén actualizados.',
		image: '/images/servicio-social-alfabetizacion-digital.jpg'
	},
	{
		number: '03',
		label: 'Regístrate',
		title: 'Registra tu participación',
		description: 'Elige un área relacionada con tu carrera y tus intereses. Completa la solicitud y revisa los datos antes de enviarla.',
		image: '/images/servicio-social-salud-bienestar.jpg'
	},
	{
		number: '04',
		label: 'Participa',
		title: 'Desarrolla tus actividades',
		description: 'Sigue el plan de trabajo con el acompañamiento de tu supervisor. Registra tus actividades y guarda las evidencias de cada jornada.',
		image: '/images/servicio-social-huerto.jpg'
	},
	{
		number: '05',
		label: 'Presenta',
		title: 'Presenta tus evidencias',
		description: 'Organiza las evidencias de tus actividades y prepara el informe final. Sube los documentos a la plataforma para que puedan revisarlos.',
		image: '/images/servicio-social-regularizacion-escolar.jpg'
	},
	{
		number: '06',
		label: 'Certifícate',
		title: 'Obtén tu certificación',
		description: 'Consulta el estado de tu informe y tus evidencias. Una vez aprobados, revisa tu constancia digital en la plataforma.',
		image: '/images/servicio-social-adultos-mayores.jpg'
	}
];

const actionLineItems = [
	{
		title: 'Educación y cultura',
		description: 'Organiza sesiones de refuerzo escolar, círculos de lectura o talleres de arte con la comunidad.'
	},
	{
		title: 'Salud y bienestar',
		description: 'Participa en campañas de prevención y talleres sobre alimentación y hábitos saludables.'
	},
	{
		title: 'Desarrollo comunitario',
		description: 'Trabaja con organizaciones vecinales para identificar necesidades y diseñar proyectos locales.'
	},
	{
		title: 'Derechos humanos y equidad',
		description: 'Organiza encuentros sobre igualdad de oportunidades, inclusión y derechos de las personas mayores.'
	},
	{
		title: 'Innovación y tecnología',
		description: 'Enseña a usar herramientas digitales o desarrolla recursos educativos para escuelas y organizaciones.'
	},
	{
		title: 'Medio ambiente y sustentabilidad',
		description: 'Crea huertos comunitarios, impulsa campañas de reciclaje o participa en jornadas de reforestación.'
	}
];

const galleryItems = [
	{
		image: '/images/galeria1.webp',
		alt: 'Jornada de atención odontológica en una escuela',
		badge: 'Ayuda social',
		title: 'Servicio comunitario',
		description: 'Brindamos atención y apoyo en salud y bienestar a comunidades vulnerables, promoviendo la prevención y el cuidado integral.',
		bullets: [
			'Atención y apoyo en salud y bienestar a comunidades vulnerables',
			'Promoción de la prevención y el cuidado integral',
			'Acompañamiento y fortalecimiento comunitario',
			'Participación activa en jornadas de ayuda social'
		]
	},
	{
		image: '/images/galeria3.webp',
		alt: 'Encuentro comunitario con adultos mayores',
		badge: 'Bienestar social',
		title: 'Apoyo a adultos mayores',
		description: 'Acompañamos a adultos mayores mediante actividades recreativas, asistencia básica y fortalecimiento de su bienestar emocional.',
		bullets: [
			'Acompañamiento en actividades recreativas y sociales',
			'Asistencia básica en necesidades cotidianas',
			'Fomento del bienestar emocional y la compañía',
			'Promoción de la inclusión y el respeto generacional'
		]
	},
	{
		image: '/images/galeria2.webp',
		alt: 'Estudiante acompañando a escolares en el aula',
		badge: 'Enseñanza',
		title: 'Educación infantil',
		description: 'Desarrollamos actividades educativas para niños, reforzando el aprendizaje y promoviendo valores desde temprana edad.',
		bullets: [
			'Refuerzo del aprendizaje en áreas básicas',
			'Promoción de valores y habilidades sociales',
			'Actividades lúdicas y educativas dinámicas',
			'Estimulación del desarrollo cognitivo y creativo'
		]
	},
	{
		image: '/images/galeria5.webp',
		alt: 'Estudiantes con sus credenciales de servicio social',
		badge: 'Colaboración',
		title: 'Trabajo en equipo',
		description: 'Fomentamos el trabajo colaborativo entre estudiantes, fortaleciendo habilidades de liderazgo y comunicación.',
		bullets: [
			'Desarrollo de habilidades de liderazgo',
			'Fortalecimiento de la comunicación efectiva',
			'Fomento de la cooperación y el respeto mutuo',
			'Resolución conjunta de problemas y retos'
		]
	},
	{
		image: '/images/galeria4.webp',
		alt: 'Grupo de estudiantes durante una jornada ambiental',
		badge: 'Medio ambiente',
		title: 'Conservación ambiental',
		description: 'Realizamos campañas de limpieza y concientización ambiental para proteger nuestros recursos naturales.',
		bullets: [
			'Organización de campañas de limpieza comunitaria',
			'Promoción de la conciencia ambiental',
			'Protección de recursos naturales locales',
			'Fomento de prácticas sostenibles y ecológicas'
		]
	},
	{
		image: '/images/galeria6.webp',
		alt: 'Participantes reunidos frente a un centro educativo',
		badge: 'Integración',
		title: 'Actividades grupales',
		description: 'Organizamos actividades comunitarias que fortalecen la integración social y el sentido de pertenencia.',
		bullets: [
			'Organización de eventos comunitarios',
			'Fomento de la integración social',
			'Fortalecimiento del sentido de pertenencia',
			'Promoción de la participación activa grupal'
		]
	}
];
const indicatorsDefault = [
	{ value: '6', label: 'Lineas de Accion' },
	{ value: '700', label: 'Estudiantes' },
	{ value: '200+', label: 'Proyectos' },
	{ value: '300+', label: 'Certificaciones' },

];
const audienceItems = [
	{
		title: 'Estudiantes',
		icon: 'graduation',
		image: '/images/perfil-estudiantes.jpg',
		description: 'Organiza tu servicio social desde la inscripción hasta la constancia final.',
		points: ['Registra tu participación', 'Consulta el avance de tus actividades', 'Obtén tu constancia digital']
	},
	{
		title: 'Supervisores',
		icon: 'teacher',
		image: '/images/perfil-supervisores.jpg',
		description: 'Acompaña a tus estudiantes y revisa su desempeño en cada etapa.',
		points: ['Consulta el avance de cada estudiante', 'Valida las actividades en línea', 'Genera reportes de progreso']
	},
	{
		title: 'Personal administrativo',
		icon: 'building',
		image: '/images/perfil-administracion.jpg',
		description: 'Coordina el programa y reúne la información de los participantes.',
		points: ['Gestiona los procesos del programa', 'Monitorea los indicadores', 'Organiza y controla la documentación']
	}
];

const smartDocFeatures = [
	{
		title: 'Emisión oficial inmediata',
		description: 'Documentos listos al instante',
		icon: 'sparkles'
	},
	{
		title: 'Firmas institucionales digitales',
		description: 'Autenticidad garantizada',
		icon: 'file'
	},
	{
		title: 'Código QR verificable en línea',
		description: 'Verificacion instantanea',
		icon: 'qr'
	}
];

const faqItems = [
	{
		question: '¿A quiénes les corresponde realizar el Servicio Social Universitario y qué requisitos debo cumplir?',
		answer: 'El SSU corresponde a los estudiantes que ingresaron a la Universidad de Huánuco desde el semestre 2021-1 en adelante. En la práctica, aplica para códigos que inician con 2021, 02021 o 12021. Además, el estudiante debe tener aprobados todos los cursos del 1.er al 7.º ciclo. Si está llevando cursos de 8.º ciclo, pero aún arrastra un curso del 7.º ciclo o de ciclos anteriores, todavía no puede realizar el SSU hasta regularizar esa situación. Si ingresó antes del 2021, no le corresponde realizarlo, salvo que haya realizado traslado interno desde el año 2021 en adelante; en ese caso, se considera la fecha del traslado y sí debe realizar el SSU.'
	},
	{
		question: '¿Cuánto tiempo dura el SSU?',
		answer: 'El SSU se desarrolla durante el semestre académico y, de manera general, tiene una duración aproximada de 4 a 6 meses, según el plan de trabajo aprobado y la programación correspondiente.'
	},
	{
		question: '¿Cuáles son los pasos principales para realizar el SSU?',
		answer: 'El estudiante debe registrarse en la plataforma, seleccionar la línea de acción o actividad, cargar el plan de trabajo, esperar la revisión y aprobación del docente supervisor, ejecutar las actividades, subir las evidencias y presentar el informe final.'
	},
	{
		question: '¿Qué es el plan de trabajo, quién lo aprueba y qué pasa si no se carga a tiempo?',
		answer: 'El plan de trabajo es el documento donde se detallan las actividades que se realizarán durante el SSU. Es obligatorio y debe ser revisado y aprobado por el docente supervisor asignado. Si el estudiante no carga el plan o no logra su aprobación dentro del plazo establecido, su registro puede ser anulado y deberá realizar el SSU en el siguiente semestre académico.'
	},
	{
		question: '¿El SSU puede realizarse en grupo?',
		answer: 'Sí. El SSU puede realizarse de forma individual o grupal, según lo permitido por la actividad o el criterio del docente supervisor. En caso sea grupal, solo el estudiante responsable registra el SSU en la plataforma; sin embargo, todos los integrantes deben verificar que el grupo esté correctamente registrado y que el plan de trabajo haya sido aprobado.'
	},
	{
		question: '¿Qué son las evidencias y qué pasa si no se cargan?',
		answer: 'Las evidencias son fotos que demuestran las actividades realizadas durante el SSU. Deben cargarse en la plataforma según las indicaciones y plazos establecidos. Si el estudiante no carga la evidencia, puede recibir una observación; si vuelve a incumplir por segunda vez, se puede proceder con la anulación del SSU.'
	},
	{
		question: '¿Qué debo presentar al finalizar y cuándo se considera culminado el SSU?',
		answer: 'Al finalizar las actividades, el estudiante debe presentar el informe final y cumplir con la carga de evidencias correspondientes. El SSU se considera culminado cuando las actividades, evidencias e informe final han sido revisados y aprobados. Luego de cumplir correctamente con el proceso, el estudiante recibirá la constancia correspondiente.'
	}
];

function ImportanceIcon({ icon }) {
	if (icon === 'heart') {
		return <SocialServiceIcon size={24} color="currentColor" />;
	}

	if (icon === 'book') {
		return <SupervisorCheckIcon size={24} color="currentColor" />;
	}

	return (
		<UsersIcon />
	);
}

function AudienceIcon({ icon }) {
	if (icon === 'graduation') {
		return <AcademicManagementIcon size={24} color="currentColor" />;
	}

	if (icon === 'teacher') {
		return <SupervisorCheckIcon size={24} color="currentColor" />;
	}

	return <FacultyIcon size={24} color="currentColor" />;
}

function SmartDocIcon({ icon }) {
	if (icon === 'sparkles') {
		return <TrackingCheckIcon size={24} color="currentColor" />;
	}

	if (icon === 'file') {
		return (
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
			</svg>
		);
	}

	return (
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
			<rect width="5" height="5" x="3" y="3" rx="1" />
			<rect width="5" height="5" x="16" y="3" rx="1" />
			<rect width="5" height="5" x="3" y="16" rx="1" />
			<path d="M21 16h-3a2 2 0 0 0-2 2v3" />
			<path d="M21 21v.01" />
			<path d="M12 7v3a2 2 0 0 1-2 2H7" />
			<path d="M3 12h.01" />
			<path d="M12 3h.01" />
			<path d="M12 16v.01" />
			<path d="M16 12h1" />
			<path d="M21 12v.01" />
			<path d="M12 21v-1" />
		</svg>
	);
}

function ServiceBenefitsIcon({ icon }) {
	if (icon === 'users') {
		return <UsersIcon />;
	}

	if (icon === 'book') {
		return <SupervisorCheckIcon size={24} color="currentColor" />;
	}

	if (icon === 'award') {
		return <FacultyIcon size={24} color="currentColor" />;
	}

	return (
		<SocialServiceIcon size={24} color="currentColor" icon="heart" />
	);
}

function LandingPage() {
	const [menuOpen, setMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [showWhatsApp, setShowWhatsApp] = useState(false);
	const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 1024 : false);
	const [openFaqIndex, setOpenFaqIndex] = useState(-1);
	const [indicators, setIndicators] = useState(indicatorsDefault);
	const [totalProyectos, setTotalProyectos] = useState(0);
	const [totalCertificaciones, setTotalCertificaciones] = useState(0);
	const [totalLineasAccion, setTotalLineasAccion] = useState(0);
	const footerRef = useRef(null);
	const preloadOffset = '300px';
	const [programRef, showProgram] = useInView(preloadOffset);
	const [importanceRef, showImportance] = useInView(preloadOffset);
	const [serviceBenefitsRef, showServiceBenefits] = useInView(preloadOffset);
	const [processRef, showProcess] = useInView(preloadOffset);
	const [actionLinesRef, showActionLines] = useInView(preloadOffset);
	const [galleryRef, showGallery] = useInView(preloadOffset);
	const [indicatorsRef, showIndicators] = useInView(preloadOffset);
	const [audienceRef, showAudience] = useInView(preloadOffset);
	const [smartDocsRef, showSmartDocs] = useInView(preloadOffset);
	const [faqRef, showFaq] = useInView(preloadOffset);
	const [contactRef, showContact] = useInView(preloadOffset);
	const lazyFallback = <PageSkeleton />;

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 80);
			const footerTop = footerRef.current?.getBoundingClientRect().top ?? Infinity;
			const footerVisible = footerTop <= window.innerHeight;
			setShowWhatsApp(window.scrollY > 600 && !footerVisible);
		};
		window.addEventListener('scroll', handleScroll, { passive: true });
		handleScroll();
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	useEffect(() => {
		const handleResize = () => setIsMobile(window.innerWidth < 1024);
		window.addEventListener('resize', handleResize);
		handleResize();
		return () => window.removeEventListener('resize', handleResize);
	}, []);

	useEffect(() => {
		if (!isMobile) setMenuOpen(false);
	}, [isMobile]);

	useEffect(() => {
		const fetchEstudiantes = async () => {
			try {
				const res = await axios.get('/api/dashboard/estudiantes-por-programa');
				const porPrograma = res.data || [];
				const totalEstudiantes = porPrograma.reduce((sum, item) => sum + (item.total || 0), 0);

				setIndicators((prev) => [
				{ value: totalLineasAccion.toString(), label: 'Lineas de Accion' },
				{ value: totalEstudiantes.toString(), label: 'Estudiantes' },
				{ value: totalProyectos.toString(), label: 'Proyectos' },
				{ value: totalCertificaciones.toString(), label: 'Certificaciones' },
			]);
		} catch (error) {
			console.error('Error obteniendo estudiantes:', error);
		}
	};

	fetchEstudiantes();
}, [totalProyectos, totalCertificaciones, totalLineasAccion]);
	useEffect(() => {
		const fetchProyectos = async () => {
			try {
				const res = await axios.get('/api/dashboard/total-trabajos-sociales-activos');
				const total = res.data?.total || 0;
				setTotalProyectos(total);
			} catch (error) {
				console.error('Error obteniendo proyectos activos:', error);
			}
		};

		fetchProyectos();
	}, []);

	useEffect(() => {
		const fetchCertificaciones = async () => {
			try {
				const res = await axios.get('/api/dashboard/total-certificados-finales');
				const total = res.data?.total || 0;
				setTotalCertificaciones(total);
			} catch (error) {
				console.error('Error obteniendo certificaciones:', error);
			}
		};

		fetchCertificaciones();
	}, []);

	useEffect(() => {
		const fetchLineasAccion = async () => {
			try {
				const res = await axios.get('/api/dashboard/total-lineas-accion');
				const total = res.data?.total || 0;
				setTotalLineasAccion(total);
			} catch (error) {
				console.error('Error obteniendo líneas de acción:', error);
			}
		};

		fetchLineasAccion();
	}, []);

	return (
		<div className="landing-page">
			<Snowfall />
			<header className={`landing-header ${scrolled ? 'landing-header--scrolled' : ''}`} id="inicio">
			<nav className="landing-header-nav">
				<div className="landing-header-row">
					<img
						src={(!scrolled && !isMobile) ? '/images/blanco.webp' : '/images/logoudh.png'}
						alt="Servicio Social UDH"
						className="landing-brand-logo"
					/>
					{isMobile && (
			<button
				className="landing-hamburger"
				onClick={() => setMenuOpen(!menuOpen)}
				aria-label="Abrir menú"
			>
				<MenuIcon size={26} color={scrolled ? '#0f2f54' : '#0f2f54'} />
			</button>
		)}

            <div className="landing-links-desktop">
                {navLinks.map((link) => (
                    <a key={link.href} href={link.href} className="landing-link">
                        {link.label}
                        <span className="landing-link-line" />
                    </a>
                ))}
            </div>

            <div className="landing-actions-desktop">
                <Link to="/login" className="landing-login-button" target="_blank" rel="noopener noreferrer">
                    <span>Ir a la plataforma</span>
                    <span style={{ marginLeft: '0.6rem', display: 'inline-flex', alignItems: 'center' }}>
                        <ImpersonateIcon size={18} color="#ffffff" aria-hidden="true" />
                    </span>
                </Link>
            </div>
        </div>
    </nav>
	
</header>

			{isMobile && menuOpen && (
				<div className={`landing-mobile-menu ${menuOpen ? 'is-open' : ''}`}>
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="landing-mobile-link"
							onClick={(e) => {
								e.preventDefault();
								setMenuOpen(false);
								setTimeout(() => {
									const target = document.querySelector(link.href);
									if (target) {
										target.scrollIntoView({ behavior: 'smooth' });
									}
								}, 150);
							}}
						>
							{link.label}
						</a>
					))}

					<Link
						to="/login"
						className="landing-login-button"
						style={{ marginTop: '0.5rem' }}
						onClick={() => setMenuOpen(false)}
					>
						Ir a la plataforma
					</Link>
				</div>
			)}

			{isMobile && (
				<div
					className={`landing-overlay ${menuOpen ? 'is-visible' : ''}`}
					onClick={() => setMenuOpen(false)}
					role="button"
					aria-hidden={!menuOpen}
				/>
			)}

			<main className="landing-main">
				<Suspense fallback={lazyFallback}>
					<HeroSection />
				</Suspense>

				<div ref={programRef} style={{ minHeight: '1px' }}>
					{showProgram ? (
						<Suspense fallback={lazyFallback}>
							<ProgramSection />
						</Suspense>
					) : null}
				</div>

				<div ref={importanceRef} style={{ minHeight: '1px' }}>
					{showImportance ? (
						<Suspense fallback={lazyFallback}>
							<ImportanceSection
								importanceItems={importanceItems}
								renderImportanceIcon={(icon) => <ImportanceIcon icon={icon} />}
							/>
						</Suspense>
					) : null}
				</div>

				<div ref={serviceBenefitsRef} style={{ minHeight: '1px' }}>
					{showServiceBenefits ? (
						<Suspense fallback={lazyFallback}>
							<ServiceBenefitsSection
								serviceBenefitsItems={serviceBenefitsItems}
								renderServiceBenefitsIcon={(icon) => <ServiceBenefitsIcon icon={icon} />}
							/>
						</Suspense>
					) : null}
				</div>

				<div id="proceso" ref={processRef} style={{ minHeight: '1px' }}>
					{showProcess ? (
						<Suspense fallback={lazyFallback}>
							<ProcessSection processSteps={processSteps} />
						</Suspense>
					) : null}
				</div>

				<div ref={actionLinesRef} style={{ minHeight: '1px' }}>
					{showActionLines ? (
						<Suspense fallback={lazyFallback}>
							<ActionLinesSection actionLineItems={actionLineItems} />
						</Suspense>
					) : null}
				</div>

				<div ref={galleryRef} style={{ minHeight: '1px' }}>
					{showGallery ? (
						<Suspense fallback={lazyFallback}>
							<GallerySection galleryItems={galleryItems} />
						</Suspense>
					) : null}
				</div>

				<div ref={indicatorsRef} style={{ minHeight: '1px' }}>
					{showIndicators ? (
						<Suspense fallback={lazyFallback}>
							<IndicatorsSection indicators={indicators} />
						</Suspense>
					) : null}
				</div>

				<div ref={audienceRef} style={{ minHeight: '1px' }}>
					{showAudience ? (
						<Suspense fallback={lazyFallback}>
							<AudienceSection
								audienceItems={audienceItems}
								renderAudienceIcon={(icon) => <AudienceIcon icon={icon} />}
							/>
						</Suspense>
					) : null}
				</div>

				<div ref={smartDocsRef} style={{ minHeight: '1px' }}>
					{showSmartDocs ? (
						<Suspense fallback={lazyFallback}>
							<SmartDocsSection
								smartDocFeatures={smartDocFeatures}
								renderSmartDocIcon={(icon) => <SmartDocIcon icon={icon} />}
							/>
						</Suspense>
					) : null}
				</div>

				<div ref={faqRef} style={{ minHeight: '1px' }}>
					{showFaq ? (
						<Suspense fallback={lazyFallback}>
							<FaqSection
								faqItems={faqItems}
								openFaqIndex={openFaqIndex}
								setOpenFaqIndex={setOpenFaqIndex}
							/>
						</Suspense>
					) : null}
				</div>

				<div ref={contactRef} style={{ minHeight: '1px' }}>
					{showContact ? (
						<Suspense fallback={lazyFallback}>
							<ContactSection />
						</Suspense>
					) : null}
				</div>
			</main>

			<FloatingWhatsAppButton showButton={showWhatsApp} />

			<footer className="landing-footer" id="contacto" ref={footerRef}>
				<div className="landing-footer-container">
					<div className="landing-footer-grid">
						<div className="landing-footer-brand-col">
							<div className="landing-footer-brand-row">
								<img
									src="/images/blanco.webp"
									alt="Universidad de Huanuco"
									className="landing-footer-brand-logo"
								/>
							</div>

							<p className="landing-footer-brand-description">
								Plataforma oficial para la gestion digital del servicio social universitario.
							</p>

							<div className="landing-footer-socials">
								<a href="https://www.facebook.com/udh.universidaddehuanuco" className="landing-footer-social-link" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
									<FacebookIcon />
								</a>
								<a href="https://www.instagram.com/udh.universidaddehuanuco" className="landing-footer-social-link" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
									<InstagramIcon />
								</a>
								<a href="https://x.com/udh_oficial" className="landing-footer-social-link" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
									<TwitterIcon />
								</a>
							</div>
						</div>

						<div className="landing-footer-links-col">
							<h3 className="landing-footer-col-title">Enlaces Rapidos</h3>
							<ul className="landing-footer-link-list">
								<li><a href="#inicio-principal">Inicio</a></li>
								<li><a href="#programa">Sobre Programa</a></li>
								<li><a href="#beneficios">Beneficios</a></li>
								<li><a href="#proceso">Proceso</a></li>
								<li><a href="#galeria">Galeria</a></li>
							</ul>
						</div>

						<div className="landing-footer-links-col">
							<h3 className="landing-footer-col-title">Recursos</h3>
							<ul className="landing-footer-link-list">
								<li><a href="#proceso">Guia de Usuario</a></li>
								<li><a href="#preguntas-frecuentes">Preguntas Frecuentes</a></li>
								<li><a href="https://serviciosocial.udh.edu.pe/">Tutoriales</a></li>
								<li><Link to="/reglamento">Reglamento</Link></li>
								<li><a href="https://wa.me/51956224252?text=Hola%20necesito%20soporte%20tecnico%20para%20la%20plataforma%20servicio%20social%20UDH" target="_blank" rel="noopener noreferrer">Soporte Tecnico</a></li>
							</ul>
						</div>

						<div className="landing-footer-contact-col">
							<h3 className="landing-footer-col-title">Contacto</h3>
							<ul className="landing-footer-contact-list">
								<li>
									<MapPinIcon />
									<span>Carretera Central km 2.6, Huanuco, Peru</span>
								</li>
								<li>
									<PhoneIcon />
									<a href="tel:+51952072469">+51 952 072 469 </a>
								</li>
								<li>
									<MailIcon />
									<a href="mailto:serviciosocial@udh.edu.pe">servicio.social@udh.edu.pe</a>
								</li>
							</ul>
						</div>
					</div>

					<div className="landing-footer-bottom">
						<p>
							© 2026 <a href="#inicio-principal" className="landing-footer-home-button">Servicio Social UDH</a>. Todos los derechos reservados.
						</p>
						<div className="landing-footer-legal-links">
							<a href="https://serviciosocial.udh.edu.pe/">Terminos y Condiciones</a>
						</div>
					</div>
				</div>
			</footer>
		</div>
	);
}

export default LandingPage;

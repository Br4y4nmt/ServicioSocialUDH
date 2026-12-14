import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

import PhoneIcon from '../../../hooks/componentes/Icons/PhoneIcon';
import MapPinIcon from '../../../hooks/componentes/Icons/MapPinIcon';
import MailIcon from '../../../hooks/componentes/Icons/MailIcon';
import ArrowRightIcon from '../../../hooks/componentes/Icons/ArrowRightIcon';
import './ContactSection.css';

export const alertSuccess = (title, text, opts = {}) => {
	return Swal.fire({
		icon: 'success',
		title,
		text,
		showConfirmButton: false,
		timer: 4000,
		timerProgressBar: true,
		...opts
	});
};

export const alertError = (title, text, opts = {}) => {
	return Swal.fire({
		icon: 'error',
		title,
		text,
		showConfirmButton: false,
		timer: 4000,
		timerProgressBar: true,
		...opts
	});
};

function ContactSection() {
	const [formData, setFormData] = useState({
		nombre_completo: '',
		correo_electronico: '',
		tipo_usuario: '',
		mensaje: ''
	});

	const [loading, setLoading] = useState(false);

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		try {
			setLoading(true);

			const res = await axios.post(
				'/api/contactos/contacto',
				formData
			);

			alertSuccess('Mensaje enviado', res.data.message);

			setFormData({
				nombre_completo: '',
				correo_electronico: '',
				tipo_usuario: '',
				mensaje: ''
			});

		} catch (err) {
			alertError('Error', 'No se pudo enviar el mensaje. Intente nuevamente.');
		} finally {
			setLoading(false);
		}
	};

	return (
		<section className="ssu-contact" id="contacto-info" aria-labelledby="contact-title">
			<div className="ssu-contact-inner">
				<div className="ssu-contact-intro">
					<div className="landing-program-label">Atención y soporte</div>
					<h2 id="contact-title">Contáctanos</h2>
					<p>¿Tienes dudas sobre el servicio social o necesitas ayuda para ingresar a la plataforma? Escríbenos o llámanos.</p>
					<address className="ssu-contact-channels">
						<a href="mailto:servicio.social@udh.edu.pe">
							<span><MailIcon /></span>
							<div><strong>Correo electrónico</strong>servicio.social@udh.edu.pe</div>
							<ArrowRightIcon />
						</a>
						<a href="tel:+51952072469">
							<span><PhoneIcon /></span>
							<div><strong>Teléfono</strong>+51 952 072 469</div>
							<ArrowRightIcon />
						</a>
						<div>
							<span><MapPinIcon /></span>
							<div><strong>Ciudad Universitaria</strong>Carretera Central km 2.6, Huánuco, Perú</div>
						</div>
					</address>
				</div>
				<form className="ssu-contact-form" onSubmit={handleSubmit} aria-labelledby="contact-form-title" aria-busy={loading}>
					<h3 id="contact-form-title">Envíanos un mensaje</h3>
					<label>
						Nombre completo
						<input name="nombre_completo" autoComplete="name" value={formData.nombre_completo}
							onChange={handleChange} placeholder="Nombres y apellidos" required />
					</label>
					<label>
						Correo electrónico
						<input type="email" name="correo_electronico" autoComplete="email" value={formData.correo_electronico}
							onChange={handleChange} placeholder="200000000@udh.edu.pe" required />
					</label>
					<label className="ssu-contact-wide">
						Tipo de usuario
						<select name="tipo_usuario" value={formData.tipo_usuario} onChange={handleChange} required>
							<option value="">Selecciona tu perfil</option>
							<option value="ESTUDIANTE">Estudiante</option>
							<option value="SUPERVISOR">Supervisor</option>
							<option value="ADMINISTRATIVO">Administrativo</option>
							<option value="OTRO">Otro</option>
						</select>
					</label>
					<label className="ssu-contact-wide">
						Mensaje
						<textarea name="mensaje" rows={4} value={formData.mensaje} onChange={handleChange}
							placeholder="Cuéntanos en qué podemos ayudarte" required />
					</label>
					<button type="submit" disabled={loading}>
						{loading ? 'Enviando…' : 'Enviar mensaje'}
						<ArrowRightIcon width={18} height={18} />
					</button>
				</form>
			</div>
		</section>
	);
}

export default ContactSection;

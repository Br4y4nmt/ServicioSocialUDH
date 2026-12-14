import React, { memo, useState } from 'react';
import './Snowfall.css';

function createFlakes() {
	return Array.from({ length: 84 }, (_, i) => {
		const speed = Math.random();
		const duration = 24 - speed * 13;
		const size = i % 3 === 0 ? 7 + speed * 8 : 1 + speed * 2;

		return {
			left: `${(i * 38.1966) % 100}%`,
			width: `${size}px`,
			opacity: 0.28 + speed * 0.48,
			animationDuration: `${duration}s`,
			animationDelay: `-${Math.random() * duration}s`,
			'--drift': `${(i % 2 ? 1 : -1) * (12 + Math.random() * 32)}px`,
		};
	});
}

function Snowfall() {
	const [flakes] = useState(createFlakes);

	return (
		<div className="landing-snow" aria-hidden="true">
			{flakes.map((style, index) => <span key={index} style={style} />)}
		</div>
	);
}

export default memo(Snowfall);

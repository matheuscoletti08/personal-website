import type { Locale } from '../i18n/locales';

export interface Project {
	title: string;
	description: Record<Locale, string>;
	technologies: string[];
	year: string;
	url: string;
	/** Where the link points. Defaults to the source repository. */
	kind?: 'repo' | 'site';
}

export const projects: Project[] = [
	{
		title: 'PMCA Filesystem Server (fork)',
		description: {
			en: 'Fork of Johannes Schnatterer’s HTTP server for Sony cameras. I added folder download as ZIP, thumbnails, image preview and a new interface.',
			pt: 'Fork do servidor HTTP de Johannes Schnatterer para câmeras Sony. Adicionei download de pastas em ZIP, thumbnails, preview de imagens e uma interface nova.',
		},
		technologies: ['Java', 'Android', 'HTTP'],
		year: '2026',
		url: 'https://github.com/matheuscoletti08/pmcaFilesystemServer',
	},
	{
		title: 'Wayclick',
		description: {
			en: 'A small input-injection utility for Linux and Wayland.',
			pt: 'Um utilitário pequeno de injeção de input para Linux e Wayland.',
		},
		technologies: ['Python', 'evdev', 'uinput'],
		year: '2026',
		url: 'https://github.com/matheuscoletti08/Wayclick',
	},
	{
		title: 'GMJ Loreto',
		description: {
			en: 'Institutional website for the GMJ Loreto youth group — events, content, donations and mission requests.',
			pt: 'Site institucional do Grupo Missionário Jovem Loreto — eventos, conteúdos, doações e pedidos de missão.',
		},
		technologies: ['Next.js', 'TypeScript'],
		year: '2026',
		url: 'https://gmjloreto.com.br',
		kind: 'site',
	},
	{
		title: 'nothing-dotfiles',
		description: {
			en: 'A bspwm desktop with a dark, "Nothing"-inspired look — polybar, rofi and a custom GTK theme.',
			pt: 'Um desktop bspwm com estética escura inspirada na "Nothing" — polybar, rofi e tema GTK próprio.',
		},
		technologies: ['bspwm', 'polybar', 'rofi'],
		year: '2026',
		url: 'https://github.com/matheuscoletti08/nothing-dotfiles',
	},
	{
		title: 'SPECTRA',
		description: {
			en: 'A retro music player in the browser: YouTube links, playlists and a Windows 9x-inspired interface.',
			pt: 'Um reprodutor de música retrô no navegador: links do YouTube, playlists e interface inspirada no Windows 9x.',
		},
		technologies: ['JavaScript', 'HTML', 'CSS'],
		year: '2026',
		url: 'https://github.com/matheuscoletti08/SPECTRA',
	},
];

export const experiments: Project[] = [
	{
		title: 'aws-golang-api',
		description: {
			en: 'A Go handler for AWS Lambda, with LocalStack in docker-compose to simulate AWS locally.',
			pt: 'Um handler Go para AWS Lambda, com LocalStack no docker-compose para simular a AWS localmente.',
		},
		technologies: ['Go', 'AWS Lambda', 'LocalStack'],
		year: '2026',
		url: 'https://github.com/matheuscoletti08/aws-golang-api',
	},
	{
		title: 'Atmos',
		description: {
			en: 'A weather app in plain HTML, CSS and JavaScript, consuming a public API.',
			pt: 'Uma aplicação de clima em HTML, CSS e JavaScript puro, consumindo uma API pública.',
		},
		technologies: ['JavaScript', 'HTML', 'CSS'],
		year: '2026',
		url: 'https://matheuscoletti08.github.io/Atmos/',
		kind: 'site',
	},
	{
		title: 'Calory',
		description: {
			en: 'A nutrition calculator: BMI, basal metabolic rate, daily calories and macros — no framework.',
			pt: 'Uma calculadora nutricional: IMC, taxa metabólica basal, calorias diárias e macros — sem framework.',
		},
		technologies: ['JavaScript', 'HTML', 'CSS'],
		year: '2026',
		url: 'https://matheuscoletti08.github.io/Calory/',
		kind: 'site',
	},
	{
		title: 'fintech-dashboard',
		description: {
			en: 'A fintech dashboard built for study purposes, in React and Vite.',
			pt: 'Um dashboard financeiro feito para estudo, em React e Vite.',
		},
		technologies: ['React', 'Vite'],
		year: '2026',
		url: 'https://github.com/matheuscoletti08/fintech-dashboard',
	},
	{
		title: 'visualg-exercises',
		description: {
			en: 'A VisualG interpreter in JavaScript, built from the PROA course exercises.',
			pt: 'Um interpretador de VisualG em JavaScript, feito a partir dos exercícios do PROA.',
		},
		technologies: ['JavaScript'],
		year: '2026',
		url: 'https://github.com/matheuscoletti08/visualg-exercises',
	},
	{
		title: 'User Management API',
		description: {
			en: 'A REST user API in C# with ASP.NET Core, Entity Framework Core and SQL Server — full CRUD with migrations.',
			pt: 'Uma API REST de usuários em C# com ASP.NET Core, Entity Framework Core e SQL Server — CRUD completo com migrations.',
		},
		technologies: ['C#', '.NET 10', 'EF Core'],
		year: '2026',
		url: 'https://github.com/matheuscoletti08/dotnet-user-management-api',
	},
	{
		title: 'ColorFlash',
		description: {
			en: 'A coloured front-camera flash in the browser, made to test what the camera API could do.',
			pt: 'Um flash colorido de câmera frontal no navegador, feito para testar o que a API de câmera fazia.',
		},
		technologies: ['JavaScript', 'HTML', 'CSS'],
		year: '2025',
		url: 'https://github.com/matheuscoletti08/ColorFlash',
	},
];

/* Matheus Coletti — comportamento da edição. Sem dependências. */
(() => {
	const root = document.documentElement;
	root.classList.add('js');

	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

	/* Tema --------------------------------------------------------------- */
	const themeButtons = [...document.querySelectorAll('[data-theme-set]')];
	const metaTheme = document.querySelector('meta[name="theme-color"]');

	const setUrlParam = (key, value) => {
		try {
			const url = new URL(window.location.href);
			url.searchParams.set(key, value);
			window.history.replaceState({}, '', url);
		} catch (error) {}
	};

	const syncThemeButtons = (theme) => {
		themeButtons.forEach((button) => {
			const active = button.dataset.themeSet === theme;
			button.setAttribute('aria-pressed', String(active));
		});
	};

	const themeWipe = document.querySelector('.theme-wipe');
	let themeBusy = false;

	const applyTheme = (theme, animate = true, updateUrl = true) => {
		if (themeBusy) return;
		const commit = () => {
			root.dataset.theme = theme;
			syncThemeButtons(theme);
			if (metaTheme) metaTheme.content = theme === 'dark' ? '#050505' : '#FFFFFF';
			try { localStorage.setItem('eim-theme', theme); } catch (error) {}
			if (updateUrl) setUrlParam('theme', theme);
		};

		if (animate && !reduceMotion.matches && themeWipe) {
			// Shutter real: cobre a tela, troca o tema no meio, revela — preserva blur.
			themeBusy = true;
			themeWipe.style.background = theme === 'dark' ? '#050505' : '#F2F2F2';
			themeWipe.classList.remove('is-running');
			// reflow para reiniciar animação
			void themeWipe.offsetWidth;
			themeWipe.classList.add('is-running');
			window.setTimeout(commit, 300);
			window.setTimeout(() => {
				themeWipe.classList.remove('is-running');
				themeBusy = false;
			}, 760);
		} else if (animate && !reduceMotion.matches) {
			themeBusy = true;
			root.classList.add('theme-transition');
			commit();
			window.setTimeout(() => {
				root.classList.remove('theme-transition');
				themeBusy = false;
			}, 320);
		} else {
			commit();
		}
	};

	applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light', false, false);
	themeButtons.forEach((button) => {
		button.addEventListener('click', () => {
			const next = button.dataset.themeSet;
			if (next === root.dataset.theme) return;
			applyTheme(next, true, true);
		});
	});

	/* Menu mobile -------------------------------------------------------- */
	const menu = document.getElementById('mobile-nav');
	const openButton = document.querySelector('[data-menu-open]');
	const closeButton = document.querySelector('[data-menu-close]');
	const firstLink = menu ? menu.querySelector('.mobile-nav__link') : null;
	let lastFocus = null;

	const focusable = () => menu
		? [...menu.querySelectorAll('a[href], button:not([disabled])')].filter((el) => !el.hidden)
		: [];

	const openMenu = () => {
		if (!menu || !openButton) return;
		lastFocus = document.activeElement;
		menu.hidden = false;
		menu.classList.remove('is-open');
		// reflow para a transição de descida funcionar no primeiro clique
		void menu.offsetWidth;
		menu.classList.add('is-open');
		openButton.setAttribute('aria-expanded', 'true');
		root.classList.add('nav-open');
		window.requestAnimationFrame(() => (firstLink || closeButton || menu).focus({ preventScroll: true }));
	};

	const closeMenu = (restore = true) => {
		if (!menu || !openButton) return;
		menu.classList.remove('is-open');
		openButton.setAttribute('aria-expanded', 'false');
		root.classList.remove('nav-open');
		window.setTimeout(() => {
			if (!menu.classList.contains('is-open')) menu.hidden = true;
		}, reduceMotion.matches ? 0 : 520);
		if (restore && lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
	};

	if (menu && openButton && closeButton) {
		openButton.addEventListener('click', () => (menu.classList.contains('is-open') ? closeMenu() : openMenu()));
		closeButton.addEventListener('click', () => closeMenu());
		menu.addEventListener('click', (event) => { if (event.target === menu) closeMenu(); });
		menu.querySelectorAll('a[href]').forEach((link) => {
			link.addEventListener('click', () => closeMenu(false));
		});
		document.addEventListener('keydown', (event) => {
			if (!menu.classList.contains('is-open')) return;
			if (event.key === 'Escape') { event.preventDefault(); closeMenu(); return; }
			if (event.key !== 'Tab') return;
			const items = focusable();
			if (!items.length) return;
			const first = items[0];
			const last = items[items.length - 1];
			if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
			else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
		});
		window.addEventListener('resize', () => {
			if (window.innerWidth > 768 && menu.classList.contains('is-open')) closeMenu(false);
		});
	}

	/* Revelações --------------------------------------------------------- */
	const revealItems = [...document.querySelectorAll('[data-reveal]')];
	const lineTargets = [...document.querySelectorAll('.rail__list, .project-list')];
	const about = document.querySelector('[data-about]');

	if (!reduceMotion.matches && 'IntersectionObserver' in window) {
		const io = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				entry.target.classList.toggle('is-in', entry.isIntersecting);
			});
		}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

		revealItems.forEach((el) => io.observe(el));
		lineTargets.forEach((el) => io.observe(el));
		if (about) {
			const aboutIo = new IntersectionObserver((entries) => {
				entries.forEach((entry) => about.classList.toggle('is-in', entry.isIntersecting));
			}, { threshold: 0.2 });
			aboutIo.observe(about);
		}
	} else {
		revealItems.forEach((el) => el.classList.add('is-in'));
		lineTargets.forEach((el) => el.classList.add('is-in'));
		if (about) about.classList.add('is-in');
	}

	/* Indicador de navegação no scroll ------------------------------------ */
	const nav = document.querySelector('.top-nav');
	const navIndicator = document.querySelector('.nav-indicator');
	const navLinks = [...document.querySelectorAll('.top-nav a[data-nav]')];
	const sections = navLinks
		.map((link) => ({ link, section: document.getElementById(link.dataset.nav) }))
		.filter((item) => item.section);

	const moveIndicator = () => {
		if (!nav || !navIndicator || !sections.length) return;
		const navRect = nav.getBoundingClientRect();
		const scrollY = window.scrollY;
		const docH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
		const progress = Math.min(Math.max(scrollY / docH, 0), 1);

		// posição contínua: interpola entre o primeiro e o último link interno
		const first = sections[0].link.getBoundingClientRect();
		const last = sections[sections.length - 1].link.getBoundingClientRect();
		const startX = first.left - navRect.left;
		const endX = last.left - navRect.left;
		const startW = first.width;
		const endW = last.width;
		const x = startX + (endX - startX) * progress;
		const w = startW + (endW - startW) * progress;

		// snap suave para o link da seção ativa
		let activeIndex = 0;
		sections.forEach((item, i) => {
			const top = item.section.getBoundingClientRect().top + scrollY;
			if (scrollY >= top - window.innerHeight * 0.45) activeIndex = i;
		});
		const active = sections[activeIndex].link.getBoundingClientRect();
		const activeX = active.left - navRect.left;
		const activeW = active.width;
		// mistura: maioria segue scroll contínuo, um pouco puxa para a seção ativa
		const mixedX = x * 0.55 + activeX * 0.45;
		const mixedW = w * 0.55 + activeW * 0.45;

		navIndicator.style.width = `${mixedW}px`;
		navIndicator.style.transform = `translateX(${mixedX}px)`;
		navIndicator.classList.add('is-ready');

		// aria-current acompanha a seção ativa
		navLinks.forEach((link, i) => link.toggleAttribute('aria-current', i === activeIndex));
	};

	let navTick = 0;
	const revealFallback = () => {
		const vh = window.innerHeight;
		[...revealItems, ...lineTargets].forEach((el) => {
			const r = el.getBoundingClientRect();
			const inView = r.bottom > 0 && r.top < vh * 0.92;
			el.classList.toggle('is-in', inView);
		});
	};

	const onScroll = () => {
		if (navTick) return;
		navTick = window.requestAnimationFrame(() => {
			navTick = 0;
			moveIndicator();
			revealFallback();
		});
	};

	window.addEventListener('scroll', onScroll, { passive: true });
	window.addEventListener('resize', onScroll);
	moveIndicator();
	revealFallback();

	/* Spotlight da faixa cinema ------------------------------------------ */
	const cinema = document.querySelector('.cinema');
	let spotlightFrame = 0;
	let spotlightX = 0;
	let spotlightY = 0;

	const spotlightEnabled = () => Boolean(cinema) && finePointer.matches && !reduceMotion.matches;
	const paintSpotlight = () => {
		spotlightFrame = 0;
		if (!cinema) return;
		cinema.style.setProperty('--mx', `${spotlightX}%`);
		cinema.style.setProperty('--my', `${spotlightY}%`);
	};
	const onPointerMove = (event) => {
		if (!spotlightEnabled() || !cinema) return;
		const rect = cinema.getBoundingClientRect();
		spotlightX = ((event.clientX - rect.left) / rect.width) * 100;
		spotlightY = ((event.clientY - rect.top) / rect.height) * 100;
		if (!spotlightFrame) spotlightFrame = requestAnimationFrame(paintSpotlight);
	};

	if (cinema) {
		cinema.addEventListener('pointerenter', () => { if (spotlightEnabled()) cinema.classList.add('is-lit'); });
		cinema.addEventListener('pointermove', onPointerMove);
		cinema.addEventListener('pointerleave', () => cinema.classList.remove('is-lit'));
		const syncSpotlight = () => { if (!spotlightEnabled()) cinema.classList.remove('is-lit'); };
		finePointer.addEventListener('change', syncSpotlight);
		reduceMotion.addEventListener('change', syncSpotlight);
	}
})();

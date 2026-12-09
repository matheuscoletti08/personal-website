import type { Locale } from './locales';

export interface Fact {
	key: string;
	value: string;
}

export interface StackItem {
	title: string;
	items: string;
}

export interface Dictionary {
	meta: {
		tagline: string;
		role: string;
		location: string;
	};
	nav: {
		index: string;
		projects: string;
		about: string;
		github: string;
	};
	common: {
		github: string;
		linkedin: string;
		email: string;
		backToTop: string;
		skipToContent: string;
		footerCtaLabel: string;
		footerCta: string;
		goToRepo: string;
		goToSite: string;
		ariaPrimaryNav: string;
		ariaMenu: string;
		ariaHome: string;
		ariaLanguageSwitcher: string;
		ariaThemeLight: string;
		ariaThemeDark: string;
	};
	home: {
		title: string;
		description: string;
		name: string;
		role: string;
		focus: string;
		intro: string;
		archive: string;
		worksTitle: string;
		worksTag: (total: string) => string;
		viewAll: string;
		stackTitle: string;
		stackTag: string;
		stack: StackItem[];
	};
	projects: {
		title: string;
		description: string;
		kicker: (projects: string, experiments: string) => string;
		pageTitle: string;
		lead: string;
		experimentsTitle: string;
		experimentsTag: string;
	};
	about: {
		title: string;
		description: string;
		kicker: string;
		pageTitle: string;
		lead: string;
		bio: string[];
		portraitAlt: string;
		portraitCaption: string;
		indexCard: string;
		indexCardTag: string;
		facts: Fact[];
	};
}

export type { Locale };

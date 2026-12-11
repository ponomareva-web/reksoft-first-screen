/* Варианты первого экрана главной Рексофт (REKSOFTSUP-347) и переключатель между ними. */
(() => {
	/* ---------- настройки ---------- */
	// Адрес Deep Dive будет меняться — он задаётся только здесь.
	const DEEP_DIVE_URL = 'https://deepdive.reksoft.com/';
	const SITE = 'https://www.reksoft.com';
	const IMG = 'assets/img/';

	// Закреплённые материалы (выбираются вручную; кроме публикаций — кейсы и услуги).
	// Тексты 1–3 — из макета; 4-й — тестовый заголовок на 400 знаков, проверка обрезки.
	const PINNED = [
		{ tags: ['Новости компании', 'ИИ'], title: 'Рексофт представил платформу AI Code Insight для масштабирования ИИ в корпоративной разработке', date: '3 декабря 2026', img: 'hero@2x.jpg', href: `${SITE}/news/reksoft-predstavil-platformu-ai-code-insight-dlya-masshtabirovaniya-ii-v-korporativnoj-razrabotke/` },
		{ tags: ['Кейс', 'Горная добыча'], title: '«Норникель» и Рексофт завершили R&D-проект по развертыванию корпоративного хранилища данных', date: '18 ноября 2026', img: 'card-finance@2x.jpg', href: `${SITE}/case-studies/` },
		{ deep: true, tags: ['Исследование'], title: 'Ставка российских промышленников на точечную цифровизацию ведет к снижению эффективности инвестиций', date: '18 ноября 2026', img: 'card-city@2x.jpg' },
		{ tags: ['Кейс', 'Горная добыча'], title: 'Рексофт и крупнейшая горнодобывающая компания России запустили единую цифровую платформу управления производством: система объединила данные с 12 рудников и 4 обогатительных фабрик, сократила простои оборудования на 18% и позволила перейти от точечной автоматизации к сквозному планированию добычи, логистики и ремонтов в режиме реального времени — проект реализован за 14 месяцев на российском стеке', date: '12 ноября 2026', img: '1920_reksoft.-avtomatizirovannaya-sistema-upravleniya-ogr-scaled.jpg', href: `${SITE}/case-studies/` },
		{ tags: ['Исследование'], title: 'Обзор B2B ИТ-рынка России и прогноз его развития', date: '5 ноября 2026', img: '1920_1-scaled.jpg', href: `${SITE}/analytics/obzor-b2b-it-rynka-rossii-i-prognoz-ego-razvitiya/` },
		{ tags: ['Статья', 'ИИ'], title: 'ИИ-агенты в 1С: риски безопасности, контроль и экономика', date: '29 октября 2026', img: '1920_2-scaled.jpg', href: `${SITE}/analytics/riski-i-bezopasnost-ii-agentov-v-1c/` },
		{ tags: ['Новости компании', 'Транспорт'], title: 'Пулково и Рексофт завершили проект по импортозамещению системы обработки багажа', date: '21 октября 2026', img: '1920_4-scaled.jpg', href: `${SITE}/news/pulkovo-i-reksoft-zavershili-proekt-po-importozameshheniyu-sistemy-obrabotki-bagazha/` },
	];
	const PRESS = [
		{ title: 'Рексофт в списке лучших работодателей России по версии Forbes и РБК', date: '23 декабря 2026', href: 'https://www.career.reksoft.com/news/reksoft-employer-rankings-2026-by-forbes/' },
		{ title: 'Пулково и Рексофт завершили проект по импортозамещению системы обработки багажа', date: '21 октября 2026', href: `${SITE}/news/pulkovo-i-reksoft-zavershili-proekt-po-importozameshheniyu-sistemy-obrabotki-bagazha/` },
		{ title: 'Рексофт представил платформу AI Code Insight для масштабирования ИИ в корпоративной разработке', date: '3 декабря 2026', href: `${SITE}/news/reksoft-predstavil-platformu-ai-code-insight-dlya-masshtabirovaniya-ii-v-korporativnoj-razrabotke/` },
	];
	const NAV = [
		['Новости компании', `${SITE}/news/`], ['Кейсы', `${SITE}/case-studies/`], ['Интервью', `${SITE}/news/`],
		['Исследования', `${SITE}/analytics/`], ['Партнерство', `${SITE}/news/`],
	];
	const VARIANTS = [
		{ id: 0, name: 'Сейчас на сайте' },
		{ id: 1, name: 'Стекло на генерации', header: 'glass' },
		{ id: 2, name: 'Карточки с картинкой', header: 'flat' },
		{ id: 3, name: 'Большая картинка + 2 материала', header: 'flat' },
		{ id: 4, name: 'Большая картинка + навигатор', header: 'flat' },
	];

	/* ---------- разметка ---------- */
	const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
	const icon = (id, cls = '') => `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true"><use href="#${id}"></use></svg>`;
	const TITLE = 'Цифровая трансформация\u00a0— от концепции до реализации';
	const LEAD = 'Создаем и трансформируем сложные системы и добиваемся устойчивых бизнес-результатов от внедрения технологий';
	const href = (m) => (m.deep ? DEEP_DIVE_URL : m.href || '#');
	const tagsHtml = (m) => `<div class="tags">${m.deep ? '<span class="tag tag--dd">Deep Dive</span>' : ''}${m.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>`;
	const dateHtml = (m) => (m.deep
		? `<div class="gcard__foot"><p class="gcard__d">${esc(m.date)}</p><p class="gcard__d gcard__d--dd">Читать на Deep Dive →</p></div>`
		: `<p class="gcard__d">${esc(m.date)}</p>`);
	const glass = (m, big) => `<a class="gcard${big ? ' gcard--big' : ''} fs-swap" href="${esc(href(m))}" target="_blank" rel="noopener" title="${esc(m.title)}">
		<div class="gcard__head">${tagsHtml(m)}<p class="gcard__t">${esc(m.title)}</p></div>${dateHtml(m)}</a>`;
	const imgCard = (m, big) => `<a class="icard${big ? ' icard--big' : ''}" href="${esc(href(m))}" target="_blank" rel="noopener" title="${esc(m.title)}">
		<div class="icard__img fs-swap"><img src="${IMG}${m.img}" alt=""></div>${glass(m, big).replace('<a class="gcard', '<div class="gcard').replace(/ href="[^"]*" target="_blank" rel="noopener" title="[^"]*"/, '').replace(/<\/a>$/, '</div>')}</a>`;
	const counter = (v) => `<span class="fs-count"><span data-cur>1</span> — ${count[v]}</span>`;
	const arrows = () => `<div class="fs-arrows"><button type="button" data-dir="prev" aria-label="Предыдущий материал">${icon('arrow')}</button><button type="button" data-dir="next" aria-label="Следующий материал">${icon('arrow')}</button></div>`;
	// Лента: первая карточка большая, дальше — малые одного размера; листается целиком справа налево.
	const MAIN = PINNED[0];
	const REST = PINNED.slice(1);
	const heroImg = (m) => `<a class="v3-hero" href="${esc(href(m))}" target="_blank" rel="noopener" title="${esc(m.title)}"><img src="${IMG}${m.img}" alt=""></a>`;
	const navRed = `<nav class="nav-red" aria-label="Публикации"><p class="nav-red__h">Публикации</p><ul>${NAV.map(([t, u]) => `<li><a href="${u}" target="_blank" rel="noopener"><span>${t}</span>${icon('arrow-export')}</a></li>`).join('')}</ul></nav>`;
	const track = {
		1: () => glass(MAIN, true) + REST.map((m) => glass(m)).join(''),
		2: () => imgCard(MAIN, true) + REST.map((m) => imgCard(m)).join(''),
		3: () => heroImg(MAIN) + REST.map((m) => imgCard(m)).join(''),
		4: () => heroImg(MAIN) + navRed + REST.map((m) => imgCard(m)).join(''),
	};
	const count = { 1: PINNED.length, 2: PINNED.length, 3: PINNED.length, 4: PINNED.length + 1 };
	

	const section = (v) => {
		const head = v === 1
			? `<div class="v1-bg"><picture><source media="(max-width: 990px)" srcset="${IMG}hero-m.jpg"><img src="${IMG}hero@2x.jpg" alt=""></picture></div><div class="v1-fade"></div><div class="v1-glow"></div>
			   <h1 class="fs-title">${TITLE}</h1>${arrows()}`
			: `<h1 class="fs-title">${TITLE}</h1><p class="fs-lead">${LEAD}</p><div class="fs-bar">${counter(v)}${arrows()}</div>`;
		const press = v === 1
			? `<div class="v1-line"></div><div class="v1-press"><div><p class="v1-press__h">Пресс-релизы</p><a class="v1-press__all" href="${SITE}/news/" target="_blank" rel="noopener">Все публикации →</a></div>
			   ${PRESS.map((p) => `<a class="press" href="${esc(p.href)}" target="_blank" rel="noopener"><span class="press__t">${esc(p.title)}</span><span class="press__d">${esc(p.date)}</span></a>`).join('')}</div>`
			: '';
		return `<section class="fs fs--${v}" data-fs="${v}" aria-label="Первый экран, вариант ${v}"><div class="fs__in">${head}<div class="fs-track" data-list>${track[v]()}</div>${press}</div></section>`;
	};

	const header = `<header class="vh" data-vh><div class="vh__in">
		<a class="vh__logo" href="${SITE}" aria-label="Рексофт"><svg viewBox="0 0 225 34"><use href="#logo"></use></svg></a>
		<nav class="vh__menu" aria-label="Основное меню">
			<a class="vh__item" data-drawer="industries" href="${SITE}/industries/">Индустрии${icon('menu-dropdown')}</a>
			<a class="vh__item" data-drawer="services" href="${SITE}/services/">Услуги${icon('menu-dropdown')}</a>
			<a class="vh__item" href="${SITE}/solutions/">Решения</a>
			<a class="vh__item" href="${SITE}/case-studies/">Кейсы</a>
			<a class="vh__item" href="${SITE}/news/">Публикации</a>
			<a class="vh__item" href="https://career.reksoft.com/" rel="nofollow">Карьера</a>
			<a class="vh__dd vh__dd--pill" href="${DEEP_DIVE_URL}" target="_blank" rel="noopener">Deep Dive <span>→</span></a>
			<a class="vh__item vh__lang" href="${SITE}/en/">ENG</a>
		</nav>
		<a class="vh__dd vh__dd--block" href="${DEEP_DIVE_URL}" target="_blank" rel="noopener">Deep Dive<svg viewBox="0 0 6 10" fill="none"><path d="M1 1l4 4-4 4" stroke="currentColor" stroke-width="1.4"/></svg></a>
		<div class="vh__ctrl"><button type="button" data-vh-search aria-label="Поиск">${icon('search')}</button><button type="button" data-vh-menu aria-label="Меню">${icon('menu')}</button></div>
	</div></header>`;

	/* ---------- шторка меню «Индустрии» / «Услуги» (макет 11151:126) ---------- */
	const DRAWERS = {
		industries: {
			title: 'Индустрии',
			lead: 'Команды специализируются на конкретных индустриях и владеют лучшими отраслевыми практиками',
			all: 'Все индустрии',
			cols: [['АПК', 'Горная добыча', 'Государство', 'Нефть и газ', 'Ритейл'], ['Страхование', 'Финансы', 'Транспорт и логистика', 'Энергетика']],
			news: ['Рексофт создает департамент «Информационная безопасность»', 'Услуга по разработке собственного стандарта АСУ ТП для промышленных холдингов'],
		},
		services: {
			title: 'Услуги',
			lead: 'Помогаем бизнесу получать системные эффекты от использования технологий',
			all: 'Все услуги',
			cols: [['Искусственный интеллект', 'Консалтинг', 'Бизнес-приложения', 'Промышленная автоматизация', 'Производственные системы (MES)'], ['Обработка данных и сквозная аналитика', 'Заказная разработка', 'Информационная безопасность', 'ИТ-инфраструктура']],
			news: ['Рексофт и «Ведомости» представляют совместный проект «Главные действующие лица российского рынка ИИ»', 'Рексофт усиливает практику 1С'],
		},
	};
	// стрелка-экспорт из макета: в покое — тонкая стрелка, при наведении — красный круг с белой стрелкой
	const drIcon = (cls) => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><circle class="dr-ic__c" cx="12" cy="12" r="10"/><path class="dr-ic__a" d="M8.6 15.4 15.4 8.6M10.2 8.6h5.2v5.2"/></svg>`;
	const arrowRight = drIcon('dr__go');
	const drawerHtml = Object.entries(DRAWERS).map(([key, d]) => `<div class="dr" data-drawer-panel="${key}" role="region" aria-label="${d.title}">
		<div class="dr__intro"><p class="dr__title">${d.title}</p><p class="dr__lead">${d.lead}</p><a class="dr__all">${d.all}</a></div>
		${d.cols.map((col) => `<ul class="dr__col">${col.map((t) => `<li><a><span>${t}</span>${arrowRight}</a></li>`).join('')}</ul>`).join('')}
		<div class="dr__news"><p class="dr__news-h">Последние новости</p>${d.news.map((t, i) => `<a class="dr__item"><span class="dr__num">[ 0${i + 1} ]</span>${drIcon('dr__ex')}<span class="dr__t">${t}</span></a>`).join('')}</div>
	</div>`).join('');

	const main = document.querySelector('main.main');
	const heroSection = document.querySelector('.section_hero');
	heroSection.insertAdjacentHTML('beforebegin', header + [1, 2, 3, 4].map(section).join(''));
	const $vh = document.querySelector('[data-vh]');
	document.body.insertAdjacentHTML('beforeend', '<div class="dr-shade" data-drawer-shade></div>');
	const shade = document.querySelector('[data-drawer-shade]');
	const desktop = () => window.innerWidth > 990;
	const drawerHide = [];
	// шторка: host — шапка, в которую она встраивается; triggers — пункты с data-drawer;
	// others — элементы шапки, наведение на которые закрывает шторку; openCls — класс открытого пункта
	const mountDrawer = (host, others, openCls, hostCls = []) => {
		host.insertAdjacentHTML('afterbegin', `<div class="dr-wrap" data-drawers>${drawerHtml}</div>`);
		const wrap = host.querySelector('[data-drawers]');
		const triggers = host.querySelectorAll('[data-drawer]');
		let open = null, tClose = 0;
		const show = (key) => {
			clearTimeout(tClose);
			if (!desktop() || open === key) return;
			drawerHide.forEach((h) => h !== hide && h());
			open = key;
			host.classList.add('is-drawer', ...hostCls);
			triggers.forEach((a) => a.classList.toggle(openCls, a.dataset.drawer === key));
			wrap.querySelectorAll('[data-drawer-panel]').forEach((p) => p.classList.toggle('is-open', p.dataset.drawerPanel === key));
			shade.classList.add('is-open');
		};
		const hide = () => {
			if (!open) return;
			open = null;
			host.classList.remove('is-drawer', ...hostCls);
			triggers.forEach((a) => a.classList.remove(openCls));
			wrap.querySelectorAll('[data-drawer-panel].is-open').forEach((el) => el.classList.remove('is-open'));
			shade.classList.remove('is-open');
		};
		drawerHide.push(hide);
		const later = () => { clearTimeout(tClose); tClose = setTimeout(hide, 200); };
		triggers.forEach((a) => {
			a.addEventListener('mouseenter', () => show(a.dataset.drawer));
			a.addEventListener('click', (e) => { e.preventDefault(); open === a.dataset.drawer ? hide() : show(a.dataset.drawer); });
		});
		// другие пункты меню закрывают шторку, сама шторка и шапка держат её открытой
		host.querySelectorAll(others).forEach((el) => el.addEventListener('mouseenter', later));
		host.addEventListener('mouseleave', later);
		host.addEventListener('mouseenter', () => clearTimeout(tClose));
		shade.addEventListener('click', hide);
		window.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
		window.addEventListener('scroll', () => { if (open && window.scrollY > 40) hide(); }, { passive: true });
		window.addEventListener('resize', () => { if (!desktop()) hide(); });
	};
	mountDrawer($vh, '.vh__menu > :not([data-drawer]), .vh__dd--block, .vh__ctrl, .vh__logo', 'is-open');

	// «Сейчас на сайте»: шапка сайта с круглыми кнопками, но шторка — наша; рядом с бургером — красная кнопка Deep Dive
	{
		const $sh = document.querySelector('.header');
		if ($sh) {
			$sh.querySelectorAll('[data-dropdown-menu-key]').forEach((a) => {
				// клон без обработчиков мега-меню сайта
				const c = a.cloneNode(true);
				c.dataset.drawer = a.dataset.dropdownMenuKey === '0' ? 'industries' : 'services';
				c.removeAttribute('data-dropdown-menu-key');
				c.removeAttribute('href');
				a.replaceWith(c);
			});
			const $ctrl = $sh.querySelector('.header__controls');
			$ctrl?.insertAdjacentHTML('beforebegin', '<a class="header__dd" aria-label="Deep Dive"><span>Deep Dive</span><svg viewBox="0 0 6 10" aria-hidden="true"><path d="M1 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>');
			// выравниваем меню по шторке: слово «Индустрии» — по колонке списка шторки (x = 390 на 1440)
			const $nav = $sh.querySelector('.header__navigation');
			const alignMenu = () => {
				if (!$nav) return;
				$nav.style.transform = '';
				const first = $sh.querySelector('.header__menu li a span'); // по тексту пункта, не по краю кнопки
				const col = $sh.querySelector('.dr__col');
				if (!desktop() || !first || !col) return;
				const dx = col.getBoundingClientRect().left - first.getBoundingClientRect().left;
				$nav.style.transform = `translateX(${dx}px)`;
			};
			mountDrawer($sh, '.header__menu a:not([data-drawer]), .header__language, .header__controls, .header__dd, .header__logo', '-dropdown', ['-dropdown']); // -dropdown у шапки — серые кнопки, как у сайта при открытом меню
			alignMenu();
			window.addEventListener('resize', alignMenu);
			document.fonts?.ready.then(alignMenu);
		}
	}

	/* ---------- листание ленты: стрелки двигают её на одну карточку, плавно справа налево ---------- */
	document.querySelectorAll('[data-fs]').forEach((fs) => {
		const list = fs.querySelector('[data-list]');
		const cur = fs.querySelector('[data-cur]');
		const prev = fs.querySelector('[data-dir="prev"]');
		const next = fs.querySelector('[data-dir="next"]');
		const items = () => [...list.children];
		const pad = () => parseFloat(getComputedStyle(list).paddingLeft) || 0;
		const maxScroll = () => list.scrollWidth - list.clientWidth;
		const index = () => {
			const x = list.scrollLeft + pad();
			let best = 0, d = Infinity;
			items().forEach((el, k) => { const dd = Math.abs(el.offsetLeft - x); if (dd < d) { d = dd; best = k; } });
			return best;
		};
		const sync = () => {
			const i = index();
			if (cur) cur.textContent = i + 1;
			prev.disabled = list.scrollLeft <= 2;
			next.disabled = list.scrollLeft >= maxScroll() - 2;
		};
		const go = (dir) => {
			const kids = items();
			const t = Math.max(0, Math.min(kids.length - 1, index() + dir));
			glide(Math.min(kids[t].offsetLeft - pad(), maxScroll()));
		};
		// плавный ход ленты: разгон и мягкое торможение; на время хода прилипание к карточкам выключено
		let raf = 0;
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const glide = (to) => {
			cancelAnimationFrame(raf);
			const from = list.scrollLeft, dist = to - from;
			if (!dist) return;
			if (reduce) { list.scrollLeft = to; return; }
			const dur = Math.min(900, 520 + Math.abs(dist) * 0.25);
			const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
			const t0 = performance.now();
			list.style.scrollSnapType = 'none';
			list.style.scrollBehavior = 'auto';
			const step = (now) => {
				const p = Math.min(1, (now - t0) / dur);
				list.scrollLeft = from + dist * ease(p);
				if (p < 1) raf = requestAnimationFrame(step);
				else { list.style.scrollSnapType = ''; list.style.scrollBehavior = ''; }
			};
			raf = requestAnimationFrame(step);
		};
		prev.addEventListener('click', () => go(-1));
		next.addEventListener('click', () => go(1));
		list.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
		window.addEventListener('resize', sync);
		sync();
	});

	/* ---------- типографика: без висячих предлогов, союзов и частиц; тире не уходит в начало строки ---------- */
	const SHORT = /(^|[\s\u00a0(«"])(а|в|во|и|к|ко|с|со|у|о|об|от|до|за|из|на|не|ни|но|по|под|при|про|для|без|над|или|как|что|же|ли|бы|то|их|его|её|ее|это|все|всё|мы|вы|он|она|они|при)\s+/gi;
	const typo = (root) => {
		const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
			acceptNode: (n) => (n.parentElement && !n.parentElement.closest('script, style, svg, textarea, input') && /\S/.test(n.data) ? 1 : 2),
		});
		const nodes = [];
		while (w.nextNode()) nodes.push(w.currentNode);
		nodes.forEach((n) => {
			let t = n.data;
			for (let i = 0; i < 2; i++) t = t.replace(SHORT, (m, pre, word) => `${pre}${word}\u00a0`);
			t = t.replace(/\s+([—–])\s/g, '\u00a0$1 ');
			if (t !== n.data) n.data = t;
		});
	};
	typo(document.body);
	window.rsTypo = typo;

	/* ---------- ссылки никуда не ведут: прототип не уводит пользователя со страницы ---------- */
	document.addEventListener('click', (e) => {
		const a = e.target.closest('a[href]');
		if (a && !a.getAttribute('href').startsWith('#')) e.preventDefault();
	}, true);
	// адреса убираем совсем: в меню, шапке, карточках и подвале нет перелинковки (и адрес не всплывает при наведении)
	document.querySelectorAll('a[href]').forEach((a) => {
		if (a.getAttribute('href').startsWith('#')) return;
		a.removeAttribute('href'); a.removeAttribute('target'); a.removeAttribute('rel');
	});

	/* ---------- шапка: поиск и меню — те же, что на сайте ---------- */
	$vh.querySelector('[data-vh-search]').addEventListener('click', () => document.querySelector('[data-search-open]')?.click());
	$vh.querySelector('[data-vh-menu]').addEventListener('click', () => document.querySelector('[data-navigation-open]')?.click());

	/* ---------- вариант 1: лёгкий параллакс первого экрана ----------
	   фон уходит вверх медленнее страницы, свечение под заголовком — чуть быстрее фона; на телефоне и при «меньше движения» выключено */
	const bgImg = document.querySelector('.fs--1 .v1-bg img');
	const glow = document.querySelector('.fs--1 .v1-glow');
	const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	let pTick = false;
	const parallax = () => {
		pTick = false;
		if (document.body.dataset.v !== '1' || calm || window.innerWidth <= 640) { if (bgImg) bgImg.style.transform = ''; if (glow) glow.style.transform = ''; return; }
		const y = Math.max(0, Math.min(window.scrollY, window.innerHeight * 1.2));
		if (bgImg) bgImg.style.transform = `translate3d(0, ${(y * 0.3).toFixed(1)}px, 0) scale(${(1 + y * 0.00008).toFixed(4)})`;
		if (glow) glow.style.transform = `translate3d(0, ${(y * 0.15).toFixed(1)}px, 0)`;
	};
	const onScroll = () => { if (!pTick) { pTick = true; requestAnimationFrame(parallax); } };
	window.addEventListener('scroll', onScroll, { passive: true });
	window.addEventListener('resize', onScroll);


	/* ---------- изображения: было / стало ---------- */
	const CMP = [
		{ title: 'Финансы', img: '02',
			before: ['Вместо номера карты — «буквы-каракули»', 'Кривые фаски, рёбра без логики', 'Стекло без толщины и преломления', 'Красный — грязная заливка, а не свет'],
			after: ['Читаемые цифры и настоящий чип', 'Чистая геометрия и аккуратные фаски', 'Стекло с толщиной, преломлением и каустиками', 'Красный — свет внутри стекла'] },
		{ title: 'Первый экран главной', img: '01',
			before: ['Детали манипулятора «оплавлены» и срастаются', 'Мелкая «каша» на плате без логики', 'Красный размазан пятнами', 'Мыло и шум в глубине кадра'],
			after: ['Манипулятор собран как точный механизм: ровные грани и фаски', 'Мелочь убрана, крупные формы и уровни платы сохранены', 'Красный — чистый свет внутри стекла', 'Чёткий акцент на манипуляторе, фон мягко уходит в глубину'] },
	];
	const pad2 = (n) => String(n).padStart(2, '0');
	const cmpArrow = (dir) => `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#000"/><path d="${dir < 0 ? 'M13.5 7.5 9 12l4.5 4.5' : 'M10.5 7.5 15 12l-4.5 4.5'}" fill="none" stroke="#fff" stroke-width="1.8"/></svg>`;
	const cmpList = (head, items, red) => `<div class="cmp__txt${red ? ' cmp__txt--after' : ''}"><p class="cmp__h">${head}</p><ol>${items.map((t, i) => `<li><span class="cmp__n">[ ${pad2(i + 1)} ]</span><span class="cmp__t">${t}</span></li>`).join('')}</ol></div>`;
	const cmpEl = document.createElement('div');
	cmpEl.className = 'cmp';
	cmpEl.setAttribute('data-lenis-prevent', '');
	cmpEl.setAttribute('aria-label', 'Изображения: было / стало');
	cmpEl.innerHTML = `<div class="cmp__in">
		<span class="cmp__logo" aria-label="Рексофт"><svg viewBox="0 0 225 34"><use href="#logo"></use></svg></span>
		<div class="cmp__stage">${CMP.map((c, i) => `<img data-i="${i}" data-s="before" data-src="${IMG}cmp/${c.img}-before@2x.jpg" alt="${c.title} — было"><img data-i="${i}" data-s="after" data-src="${IMG}cmp/${c.img}-after@2x.jpg" alt="${c.title} — стало">`).join('')}</div>
		<div class="cmp__col">${CMP.map((c, i) => `<div class="cmp__slot" data-i="${i}">${cmpList('Проблемы', c.before)}${cmpList('Как решили', c.after, true)}</div>`).join('')}</div>
		<div class="cmp__bar">
			<span class="cmp__num"></span><span class="cmp__title"></span><span class="cmp__count"></span>
			<div class="cmp__mode" role="group" aria-label="Было или стало"><button type="button" data-mode="before">Было</button><button type="button" data-mode="after">Стало</button></div>
			<div class="cmp__arrows"><button type="button" data-step="-1" aria-label="Предыдущее изображение">${cmpArrow(-1)}</button><button type="button" data-step="1" aria-label="Следующее изображение">${cmpArrow(1)}</button></div>
		</div>
	</div>`;
	document.body.appendChild(cmpEl);
	let cmpI = 0, cmpMode = 'before', cmpLoaded = false;
	const cmpRender = () => {
		const c = CMP[cmpI];
		cmpEl.querySelector('.cmp__num').textContent = `[ ${pad2(cmpI + 1)} ]`;
		cmpEl.querySelector('.cmp__title').textContent = c.title;
		cmpEl.querySelector('.cmp__count').textContent = `${pad2(cmpI + 1)} / ${pad2(CMP.length)}`;
		cmpEl.querySelectorAll('.cmp__stage img').forEach((im) => im.classList.toggle('is-on', +im.dataset.i === cmpI && im.dataset.s === cmpMode));
		cmpEl.querySelectorAll('.cmp__slot').forEach((sl) => { sl.classList.toggle('is-on', +sl.dataset.i === cmpI); sl.dataset.mode = cmpMode; });
		cmpEl.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === cmpMode));
	};
	const cmpStep = (d) => { cmpI = (cmpI + d + CMP.length) % CMP.length; cmpMode = 'before'; cmpRender(); };
	const cmpOpen = (on) => {
		if (on && !cmpLoaded) { cmpEl.querySelectorAll('img[data-src]').forEach((im) => { im.addEventListener('error', () => { if (!im.dataset.retry) { im.dataset.retry = '1'; setTimeout(() => { im.src = `${im.dataset.src}?r=${Date.now()}`; }, 600); } }); im.src = im.dataset.src; }); cmpLoaded = true; }
		cmpEl.classList.toggle('is-open', on);
		document.documentElement.classList.toggle('cmp-lock', on);
		if (window.lenis) on ? window.lenis.stop() : window.lenis.start();
		if (on) { cmpEl.scrollTop = 0; cmpRender(); }
	};
	cmpEl.addEventListener('click', (e) => {
		const m = e.target.closest('[data-mode]'); if (m) { cmpMode = m.dataset.mode; cmpRender(); return; }
		const st = e.target.closest('[data-step]'); if (st) cmpStep(+st.dataset.step);
	});

	/* ---------- переключатель ---------- */
	const sw = document.createElement('div');
	sw.className = 'vsw';
	sw.setAttribute('role', 'group');
	sw.setAttribute('aria-label', 'Вариант первого экрана');
	sw.innerHTML = '<span class="vsw__lbl">Первый<br>экран</span>' + VARIANTS.map((v) =>
		(v.id === 1 ? '<span class="vsw__sep"></span>' : '') +
		`<button type="button" data-v="${v.id}" data-tip="${v.id ? `${v.id}. ` : ''}${v.name}" aria-label="${v.name}" aria-pressed="false">${v.id || '—'}</button>`).join('') +
		'<span class="vsw__sep vsw__sep--group"></span><span class="vsw__lbl">Image</span>' +
		'<button type="button" data-v="5" class="vsw__cmp" data-tip="Image: было / стало" aria-label="Image: было / стало" aria-pressed="false">' +
		'<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M11 4.5H4.5a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1H11z" fill="currentColor" opacity=".28"/><rect x="3.5" y="4.5" width="15" height="13" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M11 2v18" stroke="currentColor" stroke-width="1.3"/><circle cx="11" cy="11" r="3" fill="currentColor"/><path d="M10 9.6 8.8 11l1.2 1.4M12 9.6l1.2 1.4-1.2 1.4" fill="none" stroke="var(--vsw-bg,#141414)" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
	document.body.appendChild(sw);

	const get = () => { try { return localStorage.getItem('rs-fs-variant'); } catch (e) { return null; } };
	const save = (v) => { try { localStorage.setItem('rs-fs-variant', v); } catch (e) {} };
	const apply = (v) => {
		if (v === 5) {
			document.body.dataset.cmp = '1';
			sw.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.v === 5));
			if (location.hash !== '#images') history.replaceState(null, '', '#images');
			cmpOpen(true);
			return;
		}
		delete document.body.dataset.cmp;
		cmpOpen(false);
		v = VARIANTS.some((x) => x.id === v) ? v : 1;
		document.body.dataset.v = v;
		document.body.classList.toggle('v-on', v > 0);
		const conf = VARIANTS.find((x) => x.id === v);
		$vh.className = `vh vh--${conf.header || 'flat'}`;
		sw.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.v === v));
		const hash = v ? `#v${v}` : '#now';
		if (location.hash !== hash) history.replaceState(null, '', hash);
		save(v);
		// слайдеры текущей главной могли запуститься скрытыми — пересчитываем их размеры после показа
		requestAnimationFrame(() => {
			document.querySelectorAll('.swiper').forEach((el) => { const sw = el.swiper; if (sw) { sw.update(); sw.slideToLoop?.(sw.realIndex, 0); } });
			window.ScrollTrigger?.refresh();
			window.dispatchEvent(new Event('resize'));
		});
		window.scrollTo({ top: 0 });
		requestAnimationFrame(parallax);
	};
	const fromHash = () => {
		const m = location.hash.match(/^#v([1-4])$/);
		if (m) return +m[1];
		if (location.hash === '#now') return 0;
		if (location.hash === '#images') return 5;
		return null;
	};
	let start = fromHash();
	if (start === null) { const s = get(); start = s === null ? 1 : +s; }
	apply(start);
	sw.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) apply(+b.dataset.v); });
	window.addEventListener('hashchange', () => { const v = fromHash(); if (v !== null) apply(v); });
	window.addEventListener('keydown', (e) => {
		if (e.target.closest('input, textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
		if (document.body.dataset.cmp) {
			if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); cmpStep(e.key === 'ArrowLeft' ? -1 : 1); return; }
			if (e.key === ' ' || e.code === 'Space') { e.preventDefault(); cmpMode = cmpMode === 'before' ? 'after' : 'before'; cmpRender(); return; }
		}
		if (/^[0-5]$/.test(e.key)) apply(+e.key);
	});
	void main;
})();

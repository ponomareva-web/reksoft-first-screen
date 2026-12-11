/*
 * Поведение главной reksoft.com, перенесённое из бандла сайта
 * (app.js, slider-hero.js, slider-arrow-count.js, title-height.js, column-grid.js, parallax-image.js).
 * Библиотеки (Lenis, Swiper, SimpleBar, GSAP) подключены с CDN.
 */
(() => {
	const isTouch = () => window.matchMedia('(hover: none), (pointer: coarse)').matches;

	/* ---------- Lenis + шапка при скролле ---------- */
	window.lenis = new Lenis();
	const raf = (t) => { window.lenis.raf(t); requestAnimationFrame(raf); };
	requestAnimationFrame(raf);
	const $header = document.querySelector('.header');
	window.lenis.on('scroll', (e) => {
		$header.classList.toggle('-scroll', window.scrollY > 0);
		if (e.direction !== 0) $header.classList.toggle('-top', e.direction < 0);
	});

	/* ---------- Появление блоков при скролле ---------- */
	for (const box of document.querySelectorAll('[data-animation-inside]')) {
		Array.from(box.querySelectorAll(':scope > *')).forEach((el, i) => el.setAttribute('style', `--delay: ${i};`));
	}
	const io = new IntersectionObserver((entries, obs) => {
		for (const e of entries) if (e.isIntersecting) { e.target.classList.add('-scroll-visible'); obs.unobserve(e.target); }
	}, { rootMargin: window.innerWidth > 640 ? '-10% 0% -10% 0%' : '-6% 0% -6% 0%', threshold: 0 });
	const ioFooter = new IntersectionObserver((entries, obs) => {
		for (const e of entries) if (e.isIntersecting) { e.target.classList.add('-scroll-visible'); obs.unobserve(e.target); }
	}, { rootMargin: '-1% 0% -1% 0%', threshold: 0 });
	for (const el of document.querySelectorAll('[data-scroll-animation]')) {
		// первый экран показываем сразу: в невысоком окне его низ попадает в нижние 10% и анимация не срабатывала,
		// карточка слайдера оставалась сдвинутой вниз и обрезалась следующим блоком
		if (el.closest('.section_hero')) { el.classList.add('-scroll-visible'); continue; }
		(el.closest('.footer') ? ioFooter : io).observe(el);
	}

	/* ---------- Выпадающие списки [data-dropdown] ---------- */
	const ddClose = (el) => {
		el.classList.remove('-dropdown-show');
		setTimeout(() => { if (!el.classList.contains('-dropdown-show')) el.style.overflow = 'hidden'; }, 350);
	};
	const ddOpen = (el) => {
		const opened = document.querySelector('.-dropdown-show');
		if (opened && opened !== el) ddClose(opened);
		if (el.classList.contains('-dropdown-show')) return ddClose(el);
		el.classList.add('-dropdown-show');
		el.style.overflow = 'visible';
		const list = el.querySelector('[data-dropdown-list]');
		if (list && !SimpleBar.instances?.has(list)) new SimpleBar(list);
	};
	document.querySelectorAll('[data-dropdown]').forEach((el) => {
		const label = el.querySelector('[data-dropdown-label]');
		label.addEventListener('click', () => { ddOpen(el); el.classList.toggle('-label-show'); });
		el.querySelectorAll('[data-dropdown-id]').forEach((opt) => opt.addEventListener('click', () => {
			const input = el.querySelector('[data-dropdown-value]');
			if (el.dataset.dropdown === 'radio' && !opt.classList.contains('-active')) {
				el.querySelector('.-active')?.classList.remove('-active');
				opt.classList.add('-active');
				input.value = opt.dataset.dropdownId;
				label.querySelector('span').innerHTML = opt.innerHTML;
				ddClose(el);
				input.dispatchEvent(new CustomEvent('input'));
			}
		}));
	});
	document.addEventListener('click', (e) => {
		if (!e.target.closest('[data-dropdown]')) { const o = document.querySelector('.-dropdown-show'); o && ddClose(o); }
	});

	/* ---------- Мега-меню в шапке (Индустрии / Услуги) ---------- */
	const $menu = document.querySelector('[data-dropdown-menu]');
	if ($menu) {
		const $container = $menu.querySelector('[data-dropdown-menu-container]');
		let tMenu, tActive;
		const clearMenu = () => {
			tMenu = setTimeout(() => {
				$header.classList.remove('-dropdown');
				document.querySelector('[data-dropdown-menu-key].-dropdown')?.classList.remove('-dropdown');
				document.querySelector('[data-dropdown-menu-item].-active')?.classList.remove('-active');
				$menu.classList.remove('-show');
				window.lenis.start();
			}, 250);
		};
		const menuLeft = () => {
			for (const item of $menu.querySelectorAll('[data-dropdown-menu-item]')) {
				const key = document.querySelector(`[data-dropdown-menu-key="${item.dataset.dropdownMenuItem}"]`);
				const ul = item.querySelector('ul');
				if (key && ul) ul.setAttribute('style', `--ml: ${key.getBoundingClientRect().left - ul.getBoundingClientRect().left}px`);
			}
		};
		for (const key of document.querySelectorAll('[data-dropdown-menu-key]')) {
			const k = key.dataset.dropdownMenuKey;
			key.addEventListener('mouseenter', () => {
				if (key.classList.contains('-dropdown')) return;
				clearTimeout(tMenu); clearTimeout(tActive);
				$header.classList.add('-dropdown', '-top');
				window.lenis.stop();
				document.querySelector('[data-dropdown-menu-key].-dropdown')?.classList.remove('-dropdown');
				key.classList.add('-dropdown');
				$menu.querySelector('[data-dropdown-menu-item].-active')?.classList.remove('-active');
				tActive = setTimeout(() => $menu.querySelector(`[data-dropdown-menu-item="${k}"]`).classList.add('-active'), 250);
				$menu.classList.add('-show');
			});
			key.addEventListener('mouseleave', (e) => {
				const to = e.relatedTarget;
				if (!to || (to.dataset.dropdownMenuKey === undefined && to.dataset.dropdownMenuContainer === undefined)) clearMenu();
			});
		}
		$container.addEventListener('mouseleave', (e) => {
			const to = e.relatedTarget;
			if (to && to.dataset.dropdownMenuKey === undefined) clearMenu();
		});
		menuLeft();
		window.addEventListener('resize', () => setTimeout(menuLeft, 50));
	}

	/* ---------- Мобильная навигация / поиск ---------- */
	const $nav = document.querySelector('.navigation');
	if ($nav) {
		const searchInput = document.querySelector('[data-search-input]');
		const searchForm = document.querySelector('[data-search-url]');
		const hovered = (e) => { $nav.classList.remove('-sub-scrollbar'); $nav.classList.add('-content'); e.currentTarget.classList.add('-show'); };
		const unhovered = (e) => {
			const to = e.relatedTarget; if (!to) return;
			const isClose = to.dataset.navigationClose !== undefined, inForm = to.closest('.navigation__form');
			if (!isClose && !inForm) e.currentTarget.classList.remove('-show');
			if (!to.closest('[data-navigation-sub]') && !to.closest('[data-navigation-box]') && !isClose && !inForm) $nav.classList.remove('-content');
		};
		const close = () => {
			$nav.classList.remove('-show', '-root-scrollbar', '-sub-scrollbar', '-search-focus', '-content');
			$header.classList.remove('-search'); document.body.classList.remove('-search');
			$nav.querySelectorAll('.-show').forEach((el) => el.classList.remove('-show'));
			document.querySelectorAll('.navigation__sub.-sub-clone').forEach((el) => el.remove());
			window.lenis.start();
			if (searchInput) searchInput.value = '';
			searchForm?.classList.remove('-has-value');
		};
		document.querySelector('[data-navigation-open]')?.addEventListener('click', () => {
			$nav.classList.add('-show'); window.lenis.stop();
			setTimeout(() => $nav.classList.add('-root-scrollbar'), 600);
		});
		document.querySelector('[data-navigation-close]')?.addEventListener('click', close);
		document.querySelector('[data-search-open]')?.addEventListener('click', () => {
			$nav.classList.add('-show'); $header.classList.add('-search'); document.body.classList.add('-search');
			window.lenis.stop(); searchInput?.focus();
		});
		searchInput?.addEventListener('input', () => searchForm?.classList.toggle('-has-value', searchInput.value.trim().length > 0));
		searchInput?.addEventListener('focus', () => {
			if ($header.classList.contains('-search')) return;
			$nav.querySelectorAll('[data-navigation-sub].-show, [data-navigation-box].-show').forEach((el) => el.classList.remove('-show'));
			$nav.classList.remove('-content'); $nav.classList.add('-search-focus');
		});
		document.querySelector('[data-search-clear]')?.addEventListener('click', () => {
			searchInput.value = ''; searchInput.focus(); searchForm?.classList.remove('-has-value');
		});
		// поиск на сайте работает через ajax WP — в прототипе форма никуда не отправляется
		searchForm?.addEventListener('submit', (e) => e.preventDefault());
		document.querySelectorAll('[data-search-back]').forEach((b) => b.addEventListener('click', () => {
			$nav.classList.remove('-search-focus', '-content', '-sub-scrollbar'); $nav.classList.add('-root-scrollbar');
			$header.classList.remove('-search'); document.body.classList.remove('-search');
		}));
		if (!isTouch()) for (const box of document.querySelectorAll('[data-navigation-box]')) {
			box.addEventListener('mouseenter', (e) => { $nav.classList.remove('-search-focus'); hovered(e); });
			box.addEventListener('mouseleave', unhovered);
		}
		for (const sub of document.querySelectorAll('[data-navigation-sub]')) {
			sub.addEventListener('mouseenter', (e) => { $nav.classList.remove('-search-focus'); hovered(e); if (window.innerWidth <= 990) $nav.classList.remove('-root-scrollbar'); });
			sub.addEventListener('mouseleave', unhovered);
			const link = sub.querySelector('.navigation__link');
			link?.addEventListener('click', (e) => {
				if (window.innerWidth <= 990) { e.preventDefault(); $nav.classList.remove('-root-scrollbar'); }
				$nav.classList.add('-content');
				if (window.innerWidth <= 640) {
					const clone = sub.querySelector('.navigation__sub').cloneNode(true);
					const list = clone.querySelector('.navigation__sub-list');
					if (list) {
						list.removeAttribute('data-simplebar');
						const content = list.querySelector('.simplebar-content');
						if (content) list.innerHTML = content.innerHTML;
					}
					document.querySelector('.navigation__row').appendChild(clone);
					if (list) new SimpleBar(list);
					setTimeout(() => clone.classList.add('-sub-clone'), 0);
				}
				sub.classList.add('-show');
				setTimeout(() => $nav.classList.add('-sub-scrollbar'), 600);
			});
		}
		document.addEventListener('click', (e) => {
			if (!e.target.closest('[data-navigation-sub-back]')) return;
			$nav.classList.add('-root-scrollbar'); $nav.classList.remove('-sub-scrollbar');
			document.querySelector('[data-navigation-sub].-show')?.classList.remove('-show');
			const clone = document.querySelector('.navigation__sub.-sub-clone');
			if (clone) { clone.classList.remove('-sub-clone'); setTimeout(() => clone.remove(), 1000); }
		});
	}

	/* ---------- Цифры ---------- */
	for (const n of document.querySelectorAll('.numbers')) {
		const c = n.querySelectorAll('.numbers__item').length;
		if (c === 1 || c === 3) n.classList.add('-hero');
	}
	const labelHeights = () => {
		const rows = [];
		for (const item of document.querySelectorAll('.numbers__item')) {
			const l = item.querySelector('.numbers__item-label'); if (!l) continue;
			l.style.removeProperty('--label-height');
			const top = item.getBoundingClientRect().top;
			const row = rows.find((r) => r.top === top);
			row ? row.list.push(l) : rows.push({ top, list: [l] });
		}
		for (const r of rows) {
			const max = Math.max(...r.list.map((l) => Math.ceil(l.scrollHeight)));
			r.list.forEach((l) => l.style.setProperty('--label-height', `${max}px`));
		}
	};
	document.fonts.ready.then(labelHeights);
	window.addEventListener('resize', labelHeights);

	/* ---------- Индустрии: раскрытие заголовков (title-height.js) ---------- */
	const $th = document.querySelector('[data-title-height-items]');
	if ($th) {
		const calc = () => {
			for (const t of document.querySelectorAll('[data-title-height]')) {
				t.closest('[data-title-height-item]').setAttribute('style',
					`--max-height-full: ${t.clientHeight}px; --max-height-default: ${t.querySelector('[data-title-height-title]').clientHeight}px;`);
			}
			setTimeout(() => {
				$th.removeAttribute('style');
				const cs = getComputedStyle($th);
				$th.style.height = `${$th.clientHeight - parseFloat(cs.paddingBottom) - parseFloat(cs.paddingTop)}px`;
			}, 0);
		};
		document.fonts.ready.then(calc);
		for (const item of document.querySelectorAll('[data-title-height-item]')) {
			item.addEventListener('mouseenter', () => {
				$th.classList.remove('-start'); $th.classList.add('-hovered');
				document.querySelector('[data-title-height-item].-active')?.classList.remove('-active');
				item.classList.add('-active');
			});
			item.addEventListener('mouseleave', () => $th.classList.remove('-hovered'));
		}
		window.addEventListener('resize', calc);
		document.querySelector('[data-title-height-dropdown]')?.addEventListener('input', (e) => {
			const i = parseInt(e.target.value, 10);
			document.querySelector('[data-title-height-item].-show')?.classList.remove('-show');
			document.querySelectorAll('[data-title-height-item]')[i]?.classList.add('-show');
		});
	}

	/* ---------- Услуги: порядок появления (column-grid.js) ---------- */
	const services = document.querySelectorAll('.service-item');
	if (services.length) {
		const half = Math.ceil(services.length / 2);
		services.forEach((s, i) => i < half && s.classList.add('-first'));
		const order = () => {
			if (window.innerWidth > 990) {
				[...document.querySelectorAll('.service-item.-first')].forEach((s, i) => s.setAttribute('style', `--scroll-order: ${i + 1};`));
				[...document.querySelectorAll('.service-item:not(.-first)')].forEach((s, i) => s.setAttribute('style', `--scroll-order: ${i + 1};`));
			} else services.forEach((s, i) => s.setAttribute('style', `--scroll-order: ${i + 1};`));
		};
		order(); window.addEventListener('resize', order);
	}

	/* ---------- Слайдер первого экрана (slider-hero.js) ---------- */
	const heroText = document.querySelector('[data-slider-hero]');
	if (heroText) {
		const images = new Swiper('[data-slider-hero-images]', {
			slidesPerView: 1, spaceBetween: 0, speed: 750, allowTouchMove: false, watchSlidesProgress: true,
			effect: 'fade', fadeEffect: { crossFade: true }, loop: true,
		});
		const text = new Swiper(heroText, {
			slidesPerView: 1, spaceBetween: 0, speed: 350, watchSlidesProgress: true, effect: 'slide', loop: true,
			navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
			pagination: { el: '.swiper-pagination', type: 'bullets', clickable: true },
			thumbs: { swiper: images },
		});
		const cur = heroText.querySelector('.swiper-current-total span');
		cur && text.on('slideChange', () => { cur.innerHTML = `${text.realIndex + 1}`; });
	}

	/* ---------- Кейсы (slider-arrow-count.js) ---------- */
	const bindCount = (el, s) => {
		const cur = el.querySelector('.swiper-current-total span');
		cur && s.on('slideChange', () => { cur.innerHTML = `${s.realIndex + 1}`; });
	};
	for (const el of document.querySelectorAll('[data-slider-cases]')) {
		const n = el.querySelectorAll('.swiper-slide').length;
		const per = () => (window.innerWidth >= 991 ? 4 : window.innerWidth >= 641 ? 2 : 1);
		const make = (loop) => {
			const s = new Swiper(el, {
				slidesPerView: 1, spaceBetween: 0, speed: 350, observer: true, observeParents: true, watchOverflow: true,
				watchSlidesProgress: true, effect: 'slide', loop,
				navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
				breakpoints: { 641: { slidesPerView: 2 }, 991: { slidesPerView: 4 } },
			});
			s.on('observerUpdate', () => el.classList.toggle('-hide-controls', s.isLocked));
			bindCount(el, s);
			return s;
		};
		let loop = n > per(), s = make(loop);
		s.on('breakpoint', function onBp() {
			const l = n > per();
			if (l !== loop) { loop = l; s.destroy(true, true); s = make(l); s.on('breakpoint', onBp); }
		});
	}
	for (const el of document.querySelectorAll('[data-slider-arrow-count]')) {
		const n = el.querySelectorAll('.swiper-slide').length;
		const s = new Swiper(el, {
			slidesPerView: 1, spaceBetween: 0, speed: 350, observer: true, observeParents: true, watchOverflow: true,
			watchSlidesProgress: true, effect: 'slide', loop: n > (window.innerWidth >= 991 ? 2 : 1),
			navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
			breakpoints: { 991: { slidesPerView: 2 } },
		});
		const sol = el.closest('.solutions');
		const upd = () => {
			el.classList.toggle('-hide-controls', s.isLocked);
			sol?.classList.toggle('-hide-aside', s.isLocked && !sol.querySelector('.solutions__more'));
		};
		upd(); s.on('observerUpdate', upd);
		bindCount(el, s);
	}

	/* ---------- Параллакс картинки первого экрана (parallax-image.js) ---------- */
	if (window.gsap && document.querySelector('[data-scale-trigger]')) {
		gsap.registerPlugin(ScrollTrigger);
		window.lenis.on('scroll', ScrollTrigger.update);
		gsap.to('[data-scale-image]', {
			scale: 1.1, ease: 'none',
			scrollTrigger: { trigger: '[data-scale-trigger]', start: 'top top', end: 'bottom top', scrub: true },
		});
	}
})();

const navLinks = document.querySelectorAll(".site-nav a[href^='#']");
const linkByHash = new Map();
navLinks.forEach((link) => linkByHash.set(link.getAttribute("href"), link));

const sections = document.querySelectorAll(".hero, main .section");

const spyObserver = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			const link = linkByHash.get(`#${entry.target.id}`);
			if (!link || !entry.isIntersecting) return;
			navLinks.forEach((l) => l.classList.remove("active"));
			link.classList.add("active");
		});
	},
	{
		// 화면 상단(고정 내비 아래)에서 중단까지의 좁은 밴드를 기준으로 "현재 섹션"을 판정
		rootMargin: "-40% 0px -55% 0px",
		threshold: 0,
	}
);

sections.forEach((section) => spyObserver.observe(section));

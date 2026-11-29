const SUBJECT_DATA = {
	math: {
		badge: "Matematika • 10–11-sinf Stereometriya",
		title: "Stereometriya 3D Visual Laboratoriyasi",
		description: "11 ta fazoviy shakl, uchlarni va o‘rta nuqtalarni belgilab chiziq/kesim tortish, o‘lchamlar va hajm/yuza hisobi."
	},
	physics: {
		badge: "Fizika • Tez kunda",
		title: "Fizika laboratoriyasi",
		description: "Mexanika, kuchlar muvozanati, kinematika va optika simulyatorlari.",
		topics: [
			"Kuchlar va harakat (kinematika) simulyatori",
			"Optika: linzalar va nurlarning sinishi",
			"Elektr zanjirlari vizualizatsiyasi"
		]
	},
	chemistry: {
		badge: "Kimyo • 3D Molekula Geometriyasi",
		title: "Kimyo 3D Molekula Laboratoriyasi",
		description: "H₂O, CH₄, CO₂ va NH₃ molekulalarining 3D tuzilishi, atomlar, kovalent bog‘lar va fazoviy burchaklarini o‘rganing."
	},
	biology: {
		badge: "Biologiya • Tez kunda",
		title: "Biologiya laboratoriyasi",
		description: "Organizm tizimlari, hujayra va genetika bo‘yicha interaktiv modullar.",
		topics: [
			"DNK va oqsil sintezi konstruktori",
			"Osmoz va diffuziya simulyatori",
			"Qon aylanish doiralari"
		]
	}
};

const STEREO_SHAPES = {
	pyramid4: {
		name: "4-burchakli piramida",
		subtitle: "Muntazam to‘rtburchakli piramida (SABCD, M — AB o‘rtasi)",
		params: [
			{ key: "a", label: "Asos tomoni (a)", defaultVal: 6 },
			{ key: "H", label: "Balandlik (H)", defaultVal: 8 }
		],
		presetDiagonals: [
			["A", "C"],
			["B", "D"],
			["S", "O"],
			["S", "M"]
		],
		presetPlanes: [["S", "A", "C"]],
		formulas: [
			"Asos diagonali: AC = a√2",
			"Apofema: SM = √(H² + (a/2)²)",
			"Hajmi: V = ⅓ · a² · H"
		]
	},
	pyramid3: {
		name: "3-burchakli piramida",
		subtitle: "Muntazam uchburchakli piramida (SABC, M — AB o‘rtasi)",
		params: [
			{ key: "a", label: "Asos tomoni (a)", defaultVal: 6 },
			{ key: "H", label: "Balandlik (H)", defaultVal: 7 }
		],
		presetDiagonals: [
			["S", "O"],
			["A", "O"],
			["S", "M"]
		],
		presetPlanes: [["S", "A", "B"]],
		formulas: [
			"Asos yuzi: S_asos = (a²√3)/4",
			"Yon qirra: SA = √(H² + a²/3)",
			"Hajmi: V = ⅓ · S_asos · H"
		]
	},
	pyramid6: {
		name: "6-burchakli piramida",
		subtitle: "Muntazam oltiburchakli piramida (SABCDEF, M — AB o‘rtasi)",
		params: [
			{ key: "a", label: "Asos tomoni (a)", defaultVal: 4 },
			{ key: "H", label: "Balandlik (H)", defaultVal: 6 }
		],
		presetDiagonals: [
			["A", "D"],
			["S", "O"],
			["S", "M"]
		],
		presetPlanes: [["S", "A", "D"]],
		formulas: [
			"Katta diagonal: AD = 2a",
			"Apofema: SM = √(H² + (a√3/2)²)",
			"Hajmi: V = (√3/2) · a² · H"
		]
	},
	frustum: {
		name: "Kesik piramida",
		subtitle: "Muntazam 4-burchakli kesik piramida (ABCDA₁B₁C₁D₁)",
		params: [
			{ key: "a", label: "Pastki asos (a)", defaultVal: 8 },
			{ key: "b", label: "Yuqori asos (b)", defaultVal: 4 },
			{ key: "H", label: "Balandlik (H)", defaultVal: 6 }
		],
		presetDiagonals: [
			["A", "C"],
			["A₁", "C₁"],
			["A", "C₁"]
		],
		presetPlanes: [["A", "C", "C₁"]],
		formulas: [
			"Hajmi: V = ⅓ · H · (a² + ab + b²)",
			"Pastki asos: S₁ = a², Yuqori asos: S₂ = b²"
		]
	},
	parallelepiped: {
		name: "Parallelepiped",
		subtitle: "To‘g‘ri burchakli parallelepiped (ABCDA₁B₁C₁D₁)",
		params: [
			{ key: "a", label: "Uzunlik (a)", defaultVal: 6 },
			{ key: "b", label: "Eni (b)", defaultVal: 4 },
			{ key: "H", label: "Balandlik (c)", defaultVal: 5 }
		],
		presetDiagonals: [
			["A", "C"],
			["A", "C₁"],
			["B", "D₁"]
		],
		presetPlanes: [["A", "C", "C₁"]],
		formulas: [
			"Asos diagonali: d = √(a² + b²)",
			"Fazoviy diagonal: D = √(a² + b² + c²)",
			"Hajmi: V = a · b · c"
		]
	},
	cube: {
		name: "Kub",
		subtitle: "Muntazam oltiyoqlik — Kub (ABCDA₁B₁C₁D₁, M — AA₁ o‘rtasi)",
		params: [
			{ key: "a", label: "Qirra uzunligi (a)", defaultVal: 5 }
		],
		presetDiagonals: [
			["A", "C"],
			["A", "C₁"],
			["B", "D₁"]
		],
		presetPlanes: [["A", "B₁", "C₁"]],
		formulas: [
			"Yoq diagonali: d = a√2",
			"Kub diagonali: D = a√3",
			"Hajmi: V = a³"
		]
	},
	prism3: {
		name: "3-burchakli prizma",
		subtitle: "Muntazam uchburchakli to‘g‘ri prizma (ABCA₁B₁C₁)",
		params: [
			{ key: "a", label: "Asos tomoni (a)", defaultVal: 5 },
			{ key: "H", label: "Balandlik (H)", defaultVal: 7 }
		],
		presetDiagonals: [
			["A", "B₁"],
			["A", "C₁"]
		],
		presetPlanes: [["A", "B", "C₁"]],
		formulas: [
			"Yon sirt: S_yon = 3 · a · H",
			"Hajmi: V = (a²√3 / 4) · H"
		]
	},
	prism6: {
		name: "6-burchakli prizma",
		subtitle: "Muntazam oltiburchakli prizma (ABCDEFA₁B₁C₁D₁E₁F₁)",
		params: [
			{ key: "a", label: "Asos tomoni (a)", defaultVal: 4 },
			{ key: "H", label: "Balandlik (H)", defaultVal: 6 }
		],
		presetDiagonals: [
			["A", "D"],
			["A", "D₁"]
		],
		presetPlanes: [["A", "D", "D₁"]],
		formulas: [
			"Katta prizma diagonali: AD₁ = √(4a² + H²)",
			"Hajmi: V = (3√3 / 2) · a² · H"
		]
	},
	cylinder: {
		name: "Silindr",
		subtitle: "To‘g‘ri doiraviy silindr va o‘q kesimi (ABB₁A₁)",
		params: [
			{ key: "R", label: "Radius (R)", defaultVal: 3 },
			{ key: "H", label: "Balandlik (H)", defaultVal: 6 }
		],
		presetDiagonals: [
			["O", "O₁"],
			["A", "B₁"],
			["B", "A₁"]
		],
		presetPlanes: [["A", "B", "B₁"]],
		formulas: [
			"O‘q kesimi yuzi: S_o‘q = 2R · H",
			"Yon sirt: S_yon = 2πRH",
			"Hajmi: V = πR²H"
		]
	},
	cone: {
		name: "Konus",
		subtitle: "To‘g‘ri doiraviy konus va o‘q kesimi (SAB)",
		params: [
			{ key: "R", label: "Radius (R)", defaultVal: 3 },
			{ key: "H", label: "Balandlik (H)", defaultVal: 4 }
		],
		presetDiagonals: [
			["S", "O"],
			["S", "A"],
			["S", "B"]
		],
		presetPlanes: [["S", "A", "B"]],
		formulas: [
			"Yasovchi: l = SA = √(R² + H²)",
			"Yon sirt: S_yon = πRl",
			"Hajmi: V = ⅓ · πR²H"
		]
	},
	sphere: {
		name: "Shar (Sfera)",
		subtitle: "Markazi O va radiusi R bo‘lgan sfera",
		params: [
			{ key: "R", label: "Radius (R)", defaultVal: 5 }
		],
		presetDiagonals: [
			["N", "S"],
			["A", "C"],
			["B", "D"]
		],
		presetPlanes: [["N", "A", "C"]],
		formulas: [
			"Sfera sirti yuzi: S = 4πR²",
			"Shar hajmi: V = (4/3) · πR³"
		]
	}
};

const CHEM_MOLECULES_CATALOG = {
	h2o: {
		tabName: "H₂O (Suv)",
		title: "Suv molekulasi — H₂O",
		geometry: "Burchakli (V-shaklli)",
		angle: "≈ 104.5°",
		polarity: "Qutbli molekula",
		summary: "Bitta Kislorod (O) atomi va ikkita Vodorod (H) atomi qutbli kovalent bog‘lar bilan birikkan.",
		atoms: [
			{ id: 1, symbol: "O", name: "Kislorod atomi", color: 0xef4444, radius: 0.44, pos: [0, 0.22, 0] },
			{ id: 2, symbol: "H", name: "Vodorod atomi (chap)", color: 0xf8fafc, radius: 0.24, pos: [-0.88, -0.44, 0] },
			{ id: 3, symbol: "H", name: "Vodorod atomi (o‘ng)", color: 0xf8fafc, radius: 0.24, pos: [0.88, -0.44, 0] }
		],
		bonds: [
			{ from: 1, to: 2, order: 1 },
			{ from: 1, to: 3, order: 1 }
		],
		parts: [
			{
				num: 1,
				name: "Markaziy Kislorod (O) atomi",
				role: "Elektr manfiyligi yuqori markaz",
				targetAtomId: 1,
				desc: "Ikki juft bog‘lanmagan elektron juftiga ega; elektronlarni o‘ziga tortib, qisman manfiy zaryad (δ⁻) hosil qiladi."
			},
			{
				num: 2,
				name: "Vodorod (H) atomlari",
				role: "Qisman musbat (δ⁺) uchlari",
				targetAtomId: 2,
				desc: "Kislorod bilan kovalent bog‘ hosil qiladi; natijada suv molekulasi qutbli bo‘lib, vodorod bog‘lanishga kirishadi."
			},
			{
				num: 3,
				name: "104.5° burchakli tuzilish",
				role: "VSEPR burchakli geometriya",
				targetAtomId: 3,
				desc: "Erkin elektron juftlari bog‘lanish elektronlarini siqib qo‘ygani sababli burchak 109.5° dan ~104.5° gacha kichrayadi."
			}
		]
	},
	ch4: {
		tabName: "CH₄ (Metan)",
		title: "Metan molekulasi — CH₄",
		geometry: "Tetraedrik (muntazam)",
		angle: "109.5°",
		polarity: "Qutbsiz molekula",
		summary: "Markaziy Uglerod (C) atomi atrofida to‘rtta Vodorod (H) atomi fazoda simmetrik joylashgan.",
		atoms: [
			{ id: 1, symbol: "C", name: "Uglerod atomi", color: 0x334155, radius: 0.42, pos: [0, 0, 0] },
			{ id: 2, symbol: "H", name: "Vodorod 1", color: 0xf8fafc, radius: 0.23, pos: [0, 0.96, 0] },
			{ id: 3, symbol: "H", name: "Vodorod 2", color: 0xf8fafc, radius: 0.23, pos: [0.9, -0.32, 0] },
			{ id: 4, symbol: "H", name: "Vodorod 3", color: 0xf8fafc, radius: 0.23, pos: [-0.45, -0.32, 0.78] },
			{ id: 5, symbol: "H", name: "Vodorod 4", color: 0xf8fafc, radius: 0.23, pos: [-0.45, -0.32, -0.78] }
		],
		bonds: [
			{ from: 1, to: 2, order: 1 },
			{ from: 1, to: 3, order: 1 },
			{ from: 1, to: 4, order: 1 },
			{ from: 1, to: 5, order: 1 }
		],
		parts: [
			{
				num: 1,
				name: "sp³ gibridlangan Uglerod (C)",
				role: "Tetraedr markazi",
				targetAtomId: 1,
				desc: "To‘rtta valent elektronini to‘rtta vodorod bilan bir xil kovalent bog‘ hosil qilishga sarflaydi."
			},
			{
				num: 2,
				name: "To‘rtta Vodorod (H) atomi",
				role: "Tetraedr uchlari",
				targetAtomId: 2,
				desc: "Fazoda bir-biridan eng uzoq masofada joylashib, simmetrik tetraedr hosil qiladi."
			},
			{
				num: 3,
				name: "109.5° tetraedrik burchak",
				role: "Simmetrik qutbsizlik",
				targetAtomId: 3,
				desc: "Barcha bog‘lar bir xil bo‘lgani uchun dipol momentlari o‘zaro kompensatsiyalanadi."
			}
		]
	},
	co2: {
		tabName: "CO₂ (Karbonat angidrid)",
		title: "Karbonat angidrid — CO₂",
		geometry: "Chiziqli (180°)",
		angle: "180°",
		polarity: "Qutbsiz molekula",
		summary: "Markaziy Uglerod (C) atomi ikkita Kislorod (O) atomi bilan qo‘sh bog‘lar orqali bir to‘g‘ri chiziqda joylashgan.",
		atoms: [
			{ id: 1, symbol: "C", name: "Uglerod atomi", color: 0x334155, radius: 0.42, pos: [0, 0, 0] },
			{ id: 2, symbol: "O", name: "Kislorod atomi (chap)", color: 0xef4444, radius: 0.42, pos: [-1.08, 0, 0] },
			{ id: 3, symbol: "O", name: "Kislorod atomi (o‘ng)", color: 0xef4444, radius: 0.42, pos: [1.08, 0, 0] }
		],
		bonds: [
			{ from: 1, to: 2, order: 2 },
			{ from: 1, to: 3, order: 2 }
		],
		parts: [
			{
				num: 1,
				name: "sp gibridlangan Uglerod (C)",
				role: "Markaziy atom",
				targetAtomId: 1,
				desc: "Har ikki kislorod atomi bilan ikkitadan kovalent bog‘ (C=O) hosil qiladi."
			},
			{
				num: 2,
				name: "Qo‘sh bog‘lar (C=O)",
				role: "1 sigma (σ) va 1 pi (π) bog‘",
				targetAtomId: 2,
				desc: "Uglerod va kislorod orasidagi ikki karrali bog‘lanish molekula tuzilishini mustahkamlaydi."
			},
			{
				num: 3,
				name: "180° chiziqli shakl",
				role: "Qarama-qarshi yo‘nalish",
				targetAtomId: 3,
				desc: "Ikkita kislorod atomi qarama-qarshi tomonda joylashgani sababli molekula chiziqli ko‘rinishga ega."
			}
		]
	},
	nh3: {
		tabName: "NH₃ (Ammiak)",
		title: "Ammiak molekulasi — NH₃",
		geometry: "Trigonal piramidal",
		angle: "≈ 107°",
		polarity: "Qutbli molekula",
		summary: "Azot (N) atomi uchta Vodorod (H) atomi bilan bog‘lanib, pastki asosi uchburchak bo‘lgan piramida hosil qiladi.",
		atoms: [
			{ id: 1, symbol: "N", name: "Azot atomi", color: 0x3b82f6, radius: 0.42, pos: [0, 0.36, 0] },
			{ id: 2, symbol: "H", name: "Vodorod 1", color: 0xf8fafc, radius: 0.23, pos: [0.84, -0.34, 0] },
			{ id: 3, symbol: "H", name: "Vodorod 2", color: 0xf8fafc, radius: 0.23, pos: [-0.42, -0.34, 0.73] },
			{ id: 4, symbol: "H", name: "Vodorod 3", color: 0xf8fafc, radius: 0.23, pos: [-0.42, -0.34, -0.73] }
		],
		bonds: [
			{ from: 1, to: 2, order: 1 },
			{ from: 1, to: 3, order: 1 },
			{ from: 1, to: 4, order: 1 }
		],
		parts: [
			{
				num: 1,
				name: "Azot (N) atomi",
				role: "Piramida uchi",
				targetAtomId: 1,
				desc: "Uchta bog‘lovchi va bitta bo‘sh (juftlashmagan) elektron juftiga ega."
			},
			{
				num: 2,
				name: "Uchta Vodorod (H) atomi",
				role: "Piramida asosi",
				targetAtomId: 2,
				desc: "Azot ostida teng masofada joylashib, asos yuzasini tashkil etadi."
			},
			{
				num: 3,
				name: "≈ 107° bog‘lanish burchagi",
				role: "Trigonal piramida",
				targetAtomId: 3,
				desc: "Azotdagi yolg‘iz elektron jufti vodorod bog‘larini biroz pastga itaradi."
			}
		]
	}
};

const USERS_STORAGE_KEY = "visusub_users_v1";
const STATS_STORAGE_KEY = "visusub_usage_stats_v1";
let activeLabCleanup = null;
let currentSessionUserKey = null;

function getDefaultStats() {
	return {
		loggedInUsers: [],
		subjects: {
			math: [],
			physics: [],
			biology: [],
			chemistry: []
		}
	};
}

function getStats() {
	try {
		const raw = localStorage.getItem(STATS_STORAGE_KEY);
		if (!raw) {
			const init = getDefaultStats();
			localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(init));
			return init;
		}
		const parsed = JSON.parse(raw);
		return {
			loggedInUsers: Array.isArray(parsed.loggedInUsers) ? parsed.loggedInUsers : [],
			subjects: {
				math: Array.isArray(parsed.subjects?.math) ? parsed.subjects.math : [],
				physics: Array.isArray(parsed.subjects?.physics) ? parsed.subjects.physics : [],
				biology: Array.isArray(parsed.subjects?.biology) ? parsed.subjects.biology : [],
				chemistry: Array.isArray(parsed.subjects?.chemistry) ? parsed.subjects.chemistry : []
			}
		};
	} catch {
		return getDefaultStats();
	}
}

function saveStats(stats) {
	localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
}

function renderUsageStatsBar() {
	const hubScreen = document.getElementById("hubScreen");
	if (!hubScreen) return;

	let statsBar = document.getElementById("visusubStatsBar");
	if (!statsBar) {
		statsBar = document.createElement("div");
		statsBar.id = "visusubStatsBar";
		statsBar.style.cssText =
			"margin: 0 0 18px 0; padding: 14px 16px; border-radius: 14px; background: rgba(15, 23, 42, 0.72); border: 1px solid rgba(56, 189, 248, 0.25);";
		hubScreen.prepend(statsBar);
	}

	const stats = getStats();
	const totalUsers = stats.loggedInUsers.length;
	const mathCount = stats.subjects.math.length;
	const biologyCount = stats.subjects.biology.length;
	const chemistryCount = stats.subjects.chemistry.length;
	const physicsCount = stats.subjects.physics.length;

	statsBar.innerHTML = `
		<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
			<span style="font-size:12px; font-weight:600; color:#38bdf8; text-transform:uppercase; letter-spacing:0.5px;">
				Foydalanuvchilar statistikasi (kirganlar hisobi)
			</span>
			<button type="button" id="resetStatsBtn" class="btn btn-outline" style="padding:4px 10px; font-size:11px;">
				Statistikani nolga tushirish
			</button>
		</div>
		<div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap:10px;">
			<div style="padding:10px 12px; border-radius:10px; background:rgba(56, 189, 248, 0.12); border:1px solid rgba(56, 189, 248, 0.3);">
				<div style="font-size:11px; opacity:0.8;">Umumiy foydalanuvchilar</div>
				<div style="font-size:20px; font-weight:700; color:#38bdf8; margin-top:2px;">${totalUsers}</div>
			</div>
			<div style="padding:10px 12px; border-radius:10px; background:rgba(2, 6, 23, 0.55); border:1px solid rgba(148, 163, 184, 0.2);">
				<div style="font-size:11px; opacity:0.8;">Matematika</div>
				<div style="font-size:20px; font-weight:700; color:#f8fafc; margin-top:2px;">${mathCount}</div>
			</div>
			<div style="padding:10px 12px; border-radius:10px; background:rgba(2, 6, 23, 0.55); border:1px solid rgba(148, 163, 184, 0.2);">
				<div style="font-size:11px; opacity:0.8;">Biologiya</div>
				<div style="font-size:20px; font-weight:700; color:#4ade80; margin-top:2px;">${biologyCount}</div>
			</div>
			<div style="padding:10px 12px; border-radius:10px; background:rgba(2, 6, 23, 0.55); border:1px solid rgba(148, 163, 184, 0.2);">
				<div style="font-size:11px; opacity:0.8;">Kimyo</div>
				<div style="font-size:20px; font-weight:700; color:#f472b6; margin-top:2px;">${chemistryCount}</div>
			</div>
			<div style="padding:10px 12px; border-radius:10px; background:rgba(2, 6, 23, 0.55); border:1px solid rgba(148, 163, 184, 0.2);">
				<div style="font-size:11px; opacity:0.8;">Fizika</div>
				<div style="font-size:20px; font-weight:700; color:#fde047; margin-top:2px;">${physicsCount}</div>
			</div>
		</div>
	`;

	const resetBtn = statsBar.querySelector("#resetStatsBtn");
	if (resetBtn) {
		resetBtn.addEventListener("click", () => {
			const fresh = getDefaultStats();
			if (currentSessionUserKey) {
				fresh.loggedInUsers.push(currentSessionUserKey);
			}
			saveStats(fresh);
			renderUsageStatsBar();
		});
	}
}

function recordLoginUser(userKey) {
	if (!userKey) return;
	currentSessionUserKey = userKey;
	const stats = getStats();
	if (!stats.loggedInUsers.includes(userKey)) {
		stats.loggedInUsers.push(userKey);
		saveStats(stats);
	}
	renderUsageStatsBar();
}

function recordSubjectVisit(subjectKey) {
	if (!subjectKey) return;
	const userKey = currentSessionUserKey || "guest_session";
	const stats = getStats();
	if (!stats.loggedInUsers.includes(userKey)) {
		stats.loggedInUsers.push(userKey);
	}
	if (!stats.subjects[subjectKey]) {
		stats.subjects[subjectKey] = [];
	}
	if (!stats.subjects[subjectKey].includes(userKey)) {
		stats.subjects[subjectKey].push(userKey);
	}
	saveStats(stats);
	renderUsageStatsBar();
}

function getUsers() {
	const defaultUsers = [
		{
			name: "Test Foydalanuvchi",
			role: "O‘quvchi",
			email: "test@visusub.uz",
			password: "123456"
		}
	];
	try {
		const raw = localStorage.getItem(USERS_STORAGE_KEY);
		if (!raw) {
			localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(defaultUsers));
			return defaultUsers;
		}
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) && parsed.length ? parsed : defaultUsers;
	} catch {
		return defaultUsers;
	}
}

function saveUsers(users) {
	localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

function drawRoundedBoxChem(ctx, x, y, width, height, radius) {
	ctx.beginPath();
	ctx.moveTo(x + radius, y);
	ctx.lineTo(x + width - radius, y);
	ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
	ctx.lineTo(x + width, y + height - radius);
	ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
	ctx.lineTo(x + radius, y + height);
	ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
	ctx.lineTo(x, y + radius);
	ctx.quadraticCurveTo(x, y, x + radius, y);
	ctx.closePath();
}

function createAtomLabelSprite(text, color = "#f8fafc", bg = "rgba(15, 23, 42, 0.88)") {
	const canvas = document.createElement("canvas");
	canvas.width = 128;
	canvas.height = 64;
	const ctx = canvas.getContext("2d");

	drawRoundedBoxChem(ctx, 18, 10, 92, 44, 12);
	ctx.fillStyle = bg;
	ctx.fill();

	ctx.strokeStyle = "rgba(125, 211, 252, 0.85)";
	ctx.lineWidth = 3;
	ctx.stroke();

	ctx.fillStyle = color;
	ctx.font = "bold 28px sans-serif";
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText(text, 64, 33);

	const texture = new THREE.CanvasTexture(canvas);
	const mat = new THREE.SpriteMaterial({ map: texture, depthTest: false });
	const sprite = new THREE.Sprite(mat);
	sprite.scale.set(0.42, 0.22, 1);
	return sprite;
}

function createBondCylinder(p1, p2, radius = 0.065, color = 0x94a3b8) {
	const v1 = new THREE.Vector3(p1[0], p1[1], p1[2]);
	const v2 = new THREE.Vector3(p2[0], p2[1], p2[2]);
	const dir = new THREE.Vector3().subVectors(v2, v1);
	const len = dir.length();

	const geo = new THREE.CylinderGeometry(radius, radius, len, 16);
	const mat = new THREE.MeshStandardMaterial({
		color,
		roughness: 0.35,
		metalness: 0.15
	});
	const mesh = new THREE.Mesh(geo, mat);

	const mid = new THREE.Vector3().addVectors(v1, v2).multiplyScalar(0.5);
	mesh.position.copy(mid);

	const up = new THREE.Vector3(0, 1, 0);
	mesh.quaternion.setFromUnitVectors(up, dir.clone().normalize());
	return mesh;
}

function renderChemistryMoleculeLab(container) {
	if (typeof activeLabCleanup === "function") {
		activeLabCleanup();
		activeLabCleanup = null;
	}

	let currentMolKey = "h2o";
	let showLabels = true;
	let autoRotate = false;

	const molKeys = Object.keys(CHEM_MOLECULES_CATALOG);

	container.innerHTML = `
		<div style="display:flex; flex-wrap:wrap; gap:8px; justify-content:space-between; align-items:center; margin-bottom:14px;">
			<div style="display:flex; flex-wrap:wrap; gap:6px;" id="chemMolTabs">
				${molKeys
					.map(
						(k, idx) => `
					<button type="button" class="btn ${idx === 0 ? "btn-primary" : "btn-outline"} chem-mol-btn" data-mol="${k}" style="padding:6px 12px; font-size:12px;">
						${CHEM_MOLECULES_CATALOG[k].tabName}
					</button>`
					)
					.join("")}
			</div>
			<div style="display:flex; flex-wrap:wrap; gap:6px;">
				<button type="button" class="btn btn-primary" id="chemToggleLabelsBtn" style="padding:6px 12px; font-size:12px;">
					Belgilar: Yoniq
				</button>
				<button type="button" class="btn btn-outline" id="chemAutoRotateBtn" style="padding:6px 12px; font-size:12px;">
					Aylanish: O‘chiq
				</button>
				<button type="button" class="btn btn-outline" id="chemResetBtn" style="padding:6px 12px; font-size:12px;">
					Tiklash
				</button>
			</div>
		</div>

		<div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:16px; align-items:start;">
			<div style="background:radial-gradient(circle at 50% 45%, rgba(30, 41, 59, 0.9), rgba(2, 6, 23, 0.95)); border:1px solid rgba(148, 163, 184, 0.22); border-radius:14px; padding:12px;">
				<div id="chemCanvasHost" style="width:100%; height:410px; border-radius:10px; overflow:hidden; cursor:grab;"></div>
				<div style="margin-top:8px; font-size:12px; color:#94a3b8; display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">
					<span>Sichqoncha bilan 3D molekulani aylantiring</span>
					<span style="color:#f472b6;">Atom yoki bandni bosing</span>
				</div>
			</div>

			<div style="background:rgba(15, 23, 42, 0.65); border:1px solid rgba(148, 163, 184, 0.22); border-radius:14px; padding:16px; display:flex; flex-direction:column; gap:12px;">
				<div>
					<h4 id="chemMolTitle" style="font-size:18px; color:#f8fafc;"></h4>
					<p id="chemMolSummary" style="font-size:13px; color:#cbd5e1; margin-top:6px; line-height:1.45;"></p>
				</div>

				<div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap:8px;">
					<div style="padding:8px 10px; border-radius:10px; background:rgba(2, 6, 23, 0.55); border:1px solid rgba(148, 163, 184, 0.2);">
						<div style="font-size:11px; opacity:0.75;">Geometriya</div>
						<div id="chemGeometryVal" style="font-size:13px; font-weight:700; color:#38bdf8; margin-top:2px;"></div>
					</div>
					<div style="padding:8px 10px; border-radius:10px; background:rgba(2, 6, 23, 0.55); border:1px solid rgba(148, 163, 184, 0.2);">
						<div style="font-size:11px; opacity:0.75;">Bog‘ burchagi</div>
						<div id="chemAngleVal" style="font-size:13px; font-weight:700; color:#fde047; margin-top:2px;"></div>
					</div>
					<div style="padding:8px 10px; border-radius:10px; background:rgba(2, 6, 23, 0.55); border:1px solid rgba(148, 163, 184, 0.2);">
						<div style="font-size:11px; opacity:0.75;">Xususiyati</div>
						<div id="chemPolarityVal" style="font-size:13px; font-weight:700; color:#4ade80; margin-top:2px;"></div>
					</div>
				</div>

				<div id="chemPartBox" style="padding:12px 14px; border-radius:12px; background:rgba(244, 114, 182, 0.1); border:1px solid rgba(244, 114, 182, 0.32);">
					<div style="font-size:11px; color:#fde047; font-weight:700; text-transform:uppercase;">
						Tuzilish tahlili
					</div>
					<div id="chemPartTitle" style="font-size:15px; font-weight:700; color:#f8fafc; margin-top:4px;"></div>
					<div id="chemPartRole" style="font-size:12px; color:#38bdf8; margin-top:2px;"></div>
					<p id="chemPartDesc" style="font-size:13px; color:#e2e8f0; margin-top:6px; line-height:1.45;"></p>
				</div>

				<div>
					<div style="font-size:12px; font-weight:600; color:#38bdf8; margin-bottom:8px;">
						Asosiy qismlar:
					</div>
					<div id="chemPartsList" style="display:grid; gap:7px;"></div>
				</div>
			</div>
		</div>
	`;

	const canvasHost = container.querySelector("#chemCanvasHost");
	const molTitleEl = container.querySelector("#chemMolTitle");
	const molSummaryEl = container.querySelector("#chemMolSummary");
	const geomEl = container.querySelector("#chemGeometryVal");
	const angleEl = container.querySelector("#chemAngleVal");
	const polarEl = container.querySelector("#chemPolarityVal");
	const partTitleEl = container.querySelector("#chemPartTitle");
	const partRoleEl = container.querySelector("#chemPartRole");
	const partDescEl = container.querySelector("#chemPartDesc");
	const partsListEl = container.querySelector("#chemPartsList");

	const molBtns = container.querySelectorAll(".chem-mol-btn");
	const toggleLabelsBtn = container.querySelector("#chemToggleLabelsBtn");
	const autoRotateBtn = container.querySelector("#chemAutoRotateBtn");
	const resetBtn = container.querySelector("#chemResetBtn");

	if (!canvasHost || typeof THREE === "undefined") return;

	const scene = new THREE.Scene();
	const w = canvasHost.clientWidth || 440;
	const h = canvasHost.clientHeight || 410;

	const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
	camera.position.set(0.2, 0.25, 3.6);
	camera.lookAt(0, 0, 0);

	const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
	renderer.setSize(w, h);
	renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
	canvasHost.appendChild(renderer.domElement);

	const ambient = new THREE.AmbientLight(0xffffff, 0.9);
	const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
	keyLight.position.set(3.5, 5, 4.5);
	const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
	fillLight.position.set(-3.5, -2, -3);
	scene.add(ambient, keyLight, fillLight);

	const molGroup = new THREE.Group();
	scene.add(molGroup);

	let atomMeshes = [];
	let atomById = {};
	let labelSprites = [];

	function clearMolGroup() {
		while (molGroup.children.length > 0) {
			molGroup.remove(molGroup.children[0]);
		}
		atomMeshes = [];
		atomById = {};
		labelSprites = [];
	}

	function highlightAtom(targetId) {
		Object.values(atomById).forEach((entry) => {
			const isSel = entry.atom.id === targetId;
			entry.mesh.scale.setScalar(isSel ? 1.18 : 1.0);
			if (entry.mesh.material && "emissive" in entry.mesh.material) {
				entry.mesh.material.emissive.setHex(isSel ? 0xfacc15 : 0x000000);
				entry.mesh.material.emissiveIntensity = isSel ? 0.25 : 0;
			}
		});
	}

	function selectPart(num) {
		const molData = CHEM_MOLECULES_CATALOG[currentMolKey];
		if (!molData) return;

		const part = molData.parts.find((p) => p.num === num) || molData.parts[0];
		if (!part) return;

		partTitleEl.textContent = `${part.num}. ${part.name}`;
		partRoleEl.textContent = part.role;
		partDescEl.textContent = part.desc;

		partsListEl.querySelectorAll(".chem-part-btn").forEach((b) => {
			const sel = Number(b.dataset.num) === part.num;
			b.style.borderColor = sel ? "#f472b6" : "rgba(148,163,184,0.25)";
			b.style.background = sel ? "rgba(244,114,182,0.18)" : "rgba(2,6,23,0.55)";
		});

		highlightAtom(part.targetAtomId);
	}

	function loadMolecule(molKey) {
		currentMolKey = molKey;
		const molData = CHEM_MOLECULES_CATALOG[molKey];
		if (!molData) return;

		molBtns.forEach((b) => {
			const isAct = b.dataset.mol === molKey;
			b.classList.toggle("btn-primary", isAct);
			b.classList.toggle("btn-outline", !isAct);
		});

		molTitleEl.textContent = molData.title;
		molSummaryEl.textContent = molData.summary;
		geomEl.textContent = molData.geometry;
		angleEl.textContent = molData.angle;
		polarEl.textContent = molData.polarity;

		clearMolGroup();

		molData.atoms.forEach((atom) => {
			const geo = new THREE.SphereGeometry(atom.radius, 28, 22);
			const mat = new THREE.MeshStandardMaterial({
				color: atom.color,
				roughness: 0.28,
				metalness: 0.1
			});
			const mesh = new THREE.Mesh(geo, mat);
			mesh.position.set(atom.pos[0], atom.pos[1], atom.pos[2]);
			mesh.userData.atomId = atom.id;

			molGroup.add(mesh);
			atomMeshes.push(mesh);
			atomById[atom.id] = { atom, mesh };

			const sprite = createAtomLabelSprite(atom.symbol);
			sprite.position.set(atom.pos[0], atom.pos[1] + atom.radius + 0.22, atom.pos[2]);
			sprite.visible = showLabels;
			molGroup.add(sprite);
			labelSprites.push(sprite);
		});

		molData.bonds.forEach((bond) => {
			const a1 = molData.atoms.find((a) => a.id === bond.from);
			const a2 = molData.atoms.find((a) => a.id === bond.to);
			if (!a1 || !a2) return;

			if (bond.order === 2) {
				const v1 = new THREE.Vector3(...a1.pos);
				const v2 = new THREE.Vector3(...a2.pos);
				const dir = new THREE.Vector3().subVectors(v2, v1).normalize();
				const perp = new THREE.Vector3(0, 1, 0);
				if (Math.abs(dir.dot(perp)) > 0.9) perp.set(0, 0, 1);
				const offset = new THREE.Vector3().crossVectors(dir, perp).normalize().multiplyScalar(0.085);

				const p1a = v1.clone().add(offset).toArray();
				const p2a = v2.clone().add(offset).toArray();
				const p1b = v1.clone().sub(offset).toArray();
				const p2b = v2.clone().sub(offset).toArray();

				molGroup.add(createBondCylinder(p1a, p2a, 0.048, 0xcbd5e1));
				molGroup.add(createBondCylinder(p1b, p2b, 0.048, 0xcbd5e1));
			} else {
				molGroup.add(createBondCylinder(a1.pos, a2.pos, 0.062, 0x94a3b8));
			}
		});

		partsListEl.innerHTML = molData.parts
			.map(
				(p) => `
				<button type="button" class="chem-part-btn" data-num="${p.num}" style="display:flex; align-items:center; gap:10px; text-align:left; padding:8px 10px; border-radius:10px; border:1px solid rgba(148,163,184,0.25); background:rgba(2,6,23,0.55); color:#f8fafc; cursor:pointer; transition:0.15s;">
					<span style="min-width:24px; height:24px; border-radius:999px; background:#f472b6; color:#0f172a; font-weight:700; font-size:12px; display:inline-flex; align-items:center; justify-content:center;">
						${p.num}
					</span>
					<span style="font-size:13px; font-weight:500;">${p.name}</span>
				</button>
			`
			)
			.join("");

		partsListEl.querySelectorAll(".chem-part-btn").forEach((btn) => {
			btn.addEventListener("click", () => selectPart(Number(btn.dataset.num)));
		});

		selectPart(1);
	}

	molBtns.forEach((btn) => {
		btn.addEventListener("click", () => loadMolecule(btn.dataset.mol));
	});

	toggleLabelsBtn.addEventListener("click", () => {
		showLabels = !showLabels;
		labelSprites.forEach((sp) => {
			sp.visible = showLabels;
		});
		toggleLabelsBtn.textContent = showLabels ? "Belgilar: Yoniq" : "Belgilar: O‘chiq";
		toggleLabelsBtn.classList.toggle("btn-primary", showLabels);
		toggleLabelsBtn.classList.toggle("btn-outline", !showLabels);
	});

	autoRotateBtn.addEventListener("click", () => {
		autoRotate = !autoRotate;
		autoRotateBtn.textContent = autoRotate ? "Aylanish: Yoniq" : "Aylanish: O‘chiq";
		autoRotateBtn.classList.toggle("btn-primary", autoRotate);
		autoRotateBtn.classList.toggle("btn-outline", !autoRotate);
	});

	resetBtn.addEventListener("click", () => {
		molGroup.rotation.set(0, 0, 0);
	});

	const raycaster = new THREE.Raycaster();
	const pointer = new THREE.Vector2();
	let isDragging = false;
	let movedDist = 0;
	let prevX = 0;
	let prevY = 0;

	const onPointerDown = (e) => {
		isDragging = true;
		movedDist = 0;
		prevX = e.clientX;
		prevY = e.clientY;
		canvasHost.style.cursor = "grabbing";
	};

	const onPointerMove = (e) => {
		if (!isDragging) return;
		const dx = e.clientX - prevX;
		const dy = e.clientY - prevY;
		movedDist += Math.abs(dx) + Math.abs(dy);
		molGroup.rotation.y += dx * 0.012;
		molGroup.rotation.x = Math.max(-1.1, Math.min(1.1, molGroup.rotation.x + dy * 0.01));
		prevX = e.clientX;
		prevY = e.clientY;
	};

	const onPointerUp = (e) => {
		if (isDragging && movedDist < 6) {
			const rect = renderer.domElement.getBoundingClientRect();
			pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
			pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

			raycaster.setFromCamera(pointer, camera);
			const hits = raycaster.intersectObjects(atomMeshes, false);
			if (hits.length > 0 && hits[0].object.userData.atomId) {
				const clickedAtomId = hits[0].object.userData.atomId;
				const molData = CHEM_MOLECULES_CATALOG[currentMolKey];
				const matchedPart = molData?.parts.find((p) => p.targetAtomId === clickedAtomId);
				if (matchedPart) {
					selectPart(matchedPart.num);
				} else {
					highlightAtom(clickedAtomId);
				}
			}
		}
		isDragging = false;
		canvasHost.style.cursor = "grab";
	};

	const onResize = () => {
		if (!canvasHost.isConnected) return;
		const nw = canvasHost.clientWidth || 440;
		const nh = canvasHost.clientHeight || 410;
		camera.aspect = nw / nh;
		camera.updateProjectionMatrix();
		renderer.setSize(nw, nh);
	};

	canvasHost.addEventListener("pointerdown", onPointerDown);
	window.addEventListener("pointermove", onPointerMove);
	window.addEventListener("pointerup", onPointerUp);
	window.addEventListener("resize", onResize);

	loadMolecule("h2o");

	let animId = null;
	function animate() {
		animId = requestAnimationFrame(animate);
		if (autoRotate && !isDragging) {
			molGroup.rotation.y += 0.008;
		}
		renderer.render(scene, camera);
	}
	animate();

	activeLabCleanup = () => {
		if (animId) cancelAnimationFrame(animate);
		window.removeEventListener("pointermove", onPointerMove);
		window.removeEventListener("pointerup", onPointerUp);
		window.removeEventListener("resize", onResize);
		renderer.dispose();
	};
}

function drawRoundedBoxMath(ctx, x, y, width, height, radius) {
	ctx.beginPath();
	ctx.moveTo(x + radius, y);
	ctx.lineTo(x + width - radius, y);
	ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
	ctx.lineTo(x + width, y + height - radius);
	ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
	ctx.lineTo(x + radius, y + height);
	ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
	ctx.lineTo(x, y + radius);
	ctx.quadraticCurveTo(x, y, x + radius, y);
	ctx.closePath();
}

function createTextSpriteMath(text, color = "#f8fafc", bg = "rgba(15, 23, 42, 0.88)") {
	const canvas = document.createElement("canvas");
	canvas.width = 128;
	canvas.height = 64;
	const ctx = canvas.getContext("2d");

	drawRoundedBoxMath(ctx, 14, 10, 100, 44, 12);
	ctx.fillStyle = bg;
	ctx.fill();

	ctx.strokeStyle = "rgba(125, 211, 252, 0.85)";
	ctx.lineWidth = 3;
	ctx.stroke();

	ctx.fillStyle = color;
	ctx.font = "bold 28px sans-serif";
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText(text, 64, 33);

	const texture = new THREE.CanvasTexture(canvas);
	const mat = new THREE.SpriteMaterial({ map: texture, depthTest: false });
	const sprite = new THREE.Sprite(mat);
	sprite.scale.set(0.52, 0.26, 1);
	return sprite;
}

function createTriangularPrismMesh(pts2D, height, material) {
	const shape = new THREE.Shape();
	shape.moveTo(pts2D[0][0], pts2D[0][1]);
	shape.lineTo(pts2D[1][0], pts2D[1][1]);
	shape.lineTo(pts2D[2][0], pts2D[2][1]);
	shape.closePath();

	const geo = new THREE.ExtrudeGeometry(shape, {
		depth: height,
		bevelEnabled: false
	});
	geo.rotateX(Math.PI / 2);
	geo.translate(0, height / 2, 0);
	return geo;
}

function computeVolumeAndArea(shapeKey, pv) {
	const a = Number(pv.a) || 0;
	const b = Number(pv.b) || 0;
	const H = Number(pv.H) || 0;
	const R = Number(pv.R) || 0;

	if (shapeKey === "pyramid4") {
		const baseArea = a * a;
		return { baseArea, vol: (baseArea * H) / 3 };
	}
	if (shapeKey === "pyramid3") {
		const baseArea = ((a * a) * Math.sqrt(3)) / 4;
		return { baseArea, vol: (baseArea * H) / 3 };
	}
	if (shapeKey === "pyramid6") {
		const baseArea = (3 * Math.sqrt(3) * a * a) / 2;
		return { baseArea, vol: (baseArea * H) / 3 };
	}
	if (shapeKey === "frustum") {
		const baseArea = a * a;
		return { baseArea, vol: (H * (a * a + a * b + b * b)) / 3 };
	}
	if (shapeKey === "parallelepiped") {
		return { baseArea: a * b, vol: a * b * H };
	}
	if (shapeKey === "cube") {
		return { baseArea: a * a, vol: a * a * a };
	}
	if (shapeKey === "prism3") {
		const baseArea = ((a * a) * Math.sqrt(3)) / 4;
		return { baseArea, vol: baseArea * H };
	}
	if (shapeKey === "prism6") {
		const baseArea = (3 * Math.sqrt(3) * a * a) / 2;
		return { baseArea, vol: baseArea * H };
	}
	if (shapeKey === "cylinder") {
		const baseArea = Math.PI * R * R;
		return { baseArea, vol: baseArea * H };
	}
	if (shapeKey === "cone") {
		const baseArea = Math.PI * R * R;
		return { baseArea, vol: (baseArea * H) / 3 };
	}
	if (shapeKey === "sphere") {
		const baseArea = Math.PI * R * R;
		return { baseArea, vol: (4 / 3) * Math.PI * R * R * R };
	}
	return { baseArea: 0, vol: 0 };
}

function renderMathStereoLab(container) {
	if (typeof activeLabCleanup === "function") {
		activeLabCleanup();
		activeLabCleanup = null;
	}

	let autoRotate = false;
	const shapeKeys = Object.keys(STEREO_SHAPES);

	container.innerHTML = `
		<div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: space-between; align-items: center; margin-bottom: 16px;" id="shapeSelectorBar">
			<div style="display: flex; flex-wrap: wrap; gap: 8px;">
				${shapeKeys
					.map(
						(key, idx) => `
					<button type="button" class="btn ${idx === 0 ? "btn-primary" : "btn-outline"} stereo-shape-btn" data-shape="${key}" style="padding: 7px 12px; font-size: 13px;">
						${STEREO_SHAPES[key].name}
					</button>`
					)
					.join("")}
			</div>
			<div style="display: flex; flex-wrap: wrap; gap: 6px;">
				<button type="button" class="btn btn-outline" id="stereoAutoRotateBtn" style="padding: 6px 12px; font-size: 12px;">
					Aylanish: O‘chiq
				</button>
				<button type="button" class="btn btn-outline" id="stereoResetAngleBtn" style="padding: 6px 12px; font-size: 12px;">
					Tiklash
				</button>
			</div>
		</div>

		<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 18px; align-items: stretch;">
			<div style="background: rgba(2, 6, 23, 0.65); border: 1px solid rgba(148, 163, 184, 0.22); border-radius: 14px; padding: 12px; display: flex; flex-direction: column; justify-content: space-between;">
				<div id="stereoCanvasHost" style="width: 100%; height: 390px; border-radius: 10px; overflow: hidden; cursor: grab;"></div>
				<div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: space-between; align-items: center; margin-top: 10px;">
					<span id="pointSelectStatus" style="font-size: 12px; color: #38bdf8;">
						Nuqta ustiga bosing (1-nuqtani tanlang)
					</span>
					<div style="display: flex; flex-wrap: wrap; gap: 6px;">
						<button type="button" class="btn btn-outline" id="drawAllDiagonalsBtn" style="padding: 5px 10px; font-size: 12px;">
							Diagonallar
						</button>
						<button type="button" class="btn btn-outline" id="drawPresetPlaneBtn" style="padding: 5px 10px; font-size: 12px;">
							Kesim tekisligi
						</button>
						<button type="button" class="btn btn-outline" id="clearLinesBtn" style="padding: 5px 10px; font-size: 12px;">
							Tozalash
						</button>
					</div>
				</div>
			</div>

			<div style="background: rgba(15, 23, 42, 0.55); border: 1px solid rgba(148, 163, 184, 0.22); border-radius: 14px; padding: 16px; display: flex; flex-direction: column; gap: 11px;">
				<div>
					<h4 id="stereoShapeTitle" style="font-size: 18px; margin-bottom: 2px;"></h4>
					<p id="stereoShapeSubtitle" style="font-size: 12px; opacity: 0.8;"></p>
				</div>

				<div style="padding: 10px 12px; border-radius: 10px; background: rgba(2, 6, 23, 0.45); border: 1px solid rgba(148, 163, 184, 0.16);">
					<div style="font-size: 12px; font-weight: 600; color: #38bdf8; margin-bottom: 8px;">
						1. Tomonlarni belgilang (o‘lcham kiriting):
					</div>
					<div id="shapeParamsInputs" style="display: flex; flex-wrap: wrap; gap: 10px;"></div>
					<div id="shapeComputedStats" style="margin-top: 8px; font-size: 12px; color: #bae6fd; display: flex; flex-wrap: wrap; gap: 12px;"></div>
				</div>

				<div style="padding: 10px 12px; border-radius: 10px; background: rgba(2, 6, 23, 0.45); border: 1px solid rgba(148, 163, 184, 0.16);">
					<div style="font-size: 12px; font-weight: 600; color: #4ade80; margin-bottom: 8px;">
						2. Ikki nuqtani ulab chiziq / diagonal torting:
					</div>
					<div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
						<select id="pointASelect" style="padding: 6px 10px; border-radius: 8px; background: #0f172a; color: #fff; border: 1px solid rgba(148,163,184,0.35);"></select>
						<span>→</span>
						<select id="pointBSelect" style="padding: 6px 10px; border-radius: 8px; background: #0f172a; color: #fff; border: 1px solid rgba(148,163,184,0.35);"></select>
						<button type="button" class="btn btn-primary" id="connectPointsBtn" style="padding: 6px 12px; font-size: 12px;">
							Chiziq tortish
						</button>
					</div>
					<div id="drawnLinesList" style="margin-top: 8px; display: grid; gap: 4px; font-size: 12px;"></div>
				</div>

				<div style="padding: 10px 12px; border-radius: 10px; background: rgba(2, 6, 23, 0.45); border: 1px solid rgba(148, 163, 184, 0.16);">
					<div style="font-size: 12px; font-weight: 600; color: #f472b6; margin-bottom: 8px;">
						3. Uchta nuqta orqali ichki kesim tekisligi:
					</div>
					<div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
						<select id="planeP1Select" style="padding: 6px 8px; border-radius: 8px; background: #0f172a; color: #fff; border: 1px solid rgba(148,163,184,0.35);"></select>
						<select id="planeP2Select" style="padding: 6px 8px; border-radius: 8px; background: #0f172a; color: #fff; border: 1px solid rgba(148,163,184,0.35);"></select>
						<select id="planeP3Select" style="padding: 6px 8px; border-radius: 8px; background: #0f172a; color: #fff; border: 1px solid rgba(148,163,184,0.35);"></select>
						<button type="button" class="btn btn-outline" id="addPlaneBtn" style="padding: 6px 10px; font-size: 12px;">
							Kesim qo‘shish
						</button>
					</div>
					<div id="drawnPlanesList" style="margin-top: 8px; display: grid; gap: 4px; font-size: 12px;"></div>
				</div>

				<div style="padding: 10px 12px; border-radius: 10px; background: rgba(2, 6, 23, 0.45); border: 1px solid rgba(148, 163, 184, 0.16);">
					<div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 4px;">
						<label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
							<input type="checkbox" id="toggleSectionChk" checked />
							<span>Asosga parallel kesim (h):</span>
						</label>
						<strong id="labCutValue" style="color: #fde047;">50%</strong>
					</div>
					<input type="range" id="labCutSlider" min="10" max="98" value="50" style="width: 100%;" />
				</div>

				<div style="padding: 10px 12px; border-radius: 10px; background: rgba(56, 189, 248, 0.08); border: 1px solid rgba(56, 189, 248, 0.25);">
					<div style="font-size: 12px; font-weight: 600; color: #38bdf8; margin-bottom: 4px;">
						Darslik formulalari:
					</div>
					<ul id="stereoFormulasList" style="padding-left: 18px; display: grid; gap: 3px; font-size: 12px;"></ul>
				</div>
			</div>
		</div>
	`;

	const canvasHost = container.querySelector("#stereoCanvasHost");
	const slider = container.querySelector("#labCutSlider");
	const cutValEl = container.querySelector("#labCutValue");
	const toggleSectionChk = container.querySelector("#toggleSectionChk");
	const titleEl = container.querySelector("#stereoShapeTitle");
	const subtitleEl = container.querySelector("#stereoShapeSubtitle");
	const paramsHost = container.querySelector("#shapeParamsInputs");
	const statsHost = container.querySelector("#shapeComputedStats");

	const pointASelect = container.querySelector("#pointASelect");
	const pointBSelect = container.querySelector("#pointBSelect");
	const connectPointsBtn = container.querySelector("#connectPointsBtn");
	const drawnLinesList = container.querySelector("#drawnLinesList");

	const planeP1Select = container.querySelector("#planeP1Select");
	const planeP2Select = container.querySelector("#planeP2Select");
	const planeP3Select = container.querySelector("#planeP3Select");
	const addPlaneBtn = container.querySelector("#addPlaneBtn");
	const drawnPlanesList = container.querySelector("#drawnPlanesList");
	const drawPresetPlaneBtn = container.querySelector("#drawPresetPlaneBtn");

	const pointSelectStatus = container.querySelector("#pointSelectStatus");
	const drawAllDiagonalsBtn = container.querySelector("#drawAllDiagonalsBtn");
	const clearLinesBtn = container.querySelector("#clearLinesBtn");
	const formulasEl = container.querySelector("#stereoFormulasList");
	const shapeBtns = container.querySelectorAll(".stereo-shape-btn");
	const autoRotateBtn = container.querySelector("#stereoAutoRotateBtn");
	const resetAngleBtn = container.querySelector("#stereoResetAngleBtn");

	if (!canvasHost || typeof THREE === "undefined") return;

	const scene = new THREE.Scene();
	const w = canvasHost.clientWidth || 440;
	const h = canvasHost.clientHeight || 390;

	const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
	camera.position.set(4.2, 3.1, 4.6);
	camera.lookAt(0, 0, 0);

	const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
	renderer.setSize(w, h);
	renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
	canvasHost.appendChild(renderer.domElement);

	scene.add(new THREE.AmbientLight(0xffffff, 0.85));
	const dirLight = new THREE.DirectionalLight(0xffffff, 0.85);
	dirLight.position.set(4, 7, 5);
	scene.add(dirLight);

	const rootGroup = new THREE.Group();
	scene.add(rootGroup);

	const bodyMat = new THREE.MeshStandardMaterial({
		color: 0x38bdf8,
		transparent: true,
		opacity: 0.22,
		roughness: 0.3,
		side: THREE.DoubleSide,
		depthWrite: false
	});
	const edgeMat = new THREE.LineBasicMaterial({ color: 0x7dd3fc });
	const secMat = new THREE.MeshStandardMaterial({
		color: 0xd9f99d,
		emissive: 0x84cc16,
		emissiveIntensity: 0.4,
		transparent: true,
		opacity: 0.85,
		side: THREE.DoubleSide
	});
	const secEdgeMat = new THREE.LineBasicMaterial({ color: 0xfef08a });

	let currentShapeKey = "pyramid4";
	let sectionMesh = null;
	let currentUpdateSectionFn = null;
	let verticesMap = {};
	let vertexMeshes = [];
	let customLinesGroup = new THREE.Group();
	let customPlanesGroup = new THREE.Group();
	let drawnPairs = [];
	let drawnPlanes = [];
	let selectedFirstVertex = null;
	let paramValues = {};

	const LINE_COLORS = [0xf87171, 0x4ade80, 0xfacc15, 0xf472b6, 0xa78bfa, 0xfb923c];
	const PLANE_COLORS = [0xf472b6, 0x38bdf8, 0xfbbf24, 0x34d399];

	function clearGroup(grp) {
		while (grp.children.length > 0) {
			grp.remove(grp.children[0]);
		}
	}

	function addVertex(label, x, y, z, isMidpoint = false) {
		const pos = new THREE.Vector3(x, y, z);

		const dotGeo = new THREE.SphereGeometry(isMidpoint ? 0.068 : 0.085, 16, 16);
		const dotMat = new THREE.MeshStandardMaterial({
			color: isMidpoint ? 0x34d399 : 0x38bdf8,
			emissive: isMidpoint ? 0x059669 : 0x0284c7,
			emissiveIntensity: 0.5
		});
		const dotMesh = new THREE.Mesh(dotGeo, dotMat);
		dotMesh.position.copy(pos);
		dotMesh.userData.vertexLabel = label;

		const sprite = createTextSpriteMath(
			label,
			isMidpoint ? "#a7f3d0" : "#f8fafc",
			isMidpoint ? "rgba(6, 78, 59, 0.9)" : "rgba(15, 23, 42, 0.88)"
		);
		sprite.position.set(x, y + 0.21, z);

		rootGroup.add(dotMesh);
		rootGroup.add(sprite);

		verticesMap[label] = { label, pos, mesh: dotMesh, isMidpoint };
		vertexMeshes.push(dotMesh);
	}

	function highlightSelectedVertex(label) {
		Object.values(verticesMap).forEach((v) => {
			if (v.label === label) {
				v.mesh.material.color.setHex(0xfacc15);
				v.mesh.scale.set(1.45, 1.45, 1.45);
			} else {
				v.mesh.material.color.setHex(v.isMidpoint ? 0x34d399 : 0x38bdf8);
				v.mesh.scale.set(1, 1, 1);
			}
		});
	}

	function updateStatsDisplay() {
		const { baseArea, vol } = computeVolumeAndArea(currentShapeKey, paramValues);
		statsHost.innerHTML = `
			<span>Asos yuzi: <strong>${baseArea.toFixed(2)}</strong></span>
			<span>Hajmi (V): <strong style="color:#fde047;">${vol.toFixed(2)}</strong></span>
		`;
	}

	function computeRealCoordsForShape(shapeKey, label) {
		const a = Number(paramValues.a) || 5;
		const b = Number(paramValues.b) || 4;
		const H = Number(paramValues.H) || 6;
		const R = Number(paramValues.R) || 3;

		if (shapeKey === "pyramid4") {
			const h = a / 2;
			const A = [-h, 0, h], B = [h, 0, h], C = [h, 0, -h], D = [-h, 0, -h], S = [0, H, 0];
			return {
				A, B, C, D,
				O: [0, 0, 0],
				S,
				M: [(A[0] + B[0]) / 2, 0, (A[2] + B[2]) / 2],
				N: [(C[0] + D[0]) / 2, 0, (C[2] + D[2]) / 2]
			}[label] || [0, 0, 0];
		}

		if (shapeKey === "pyramid3") {
			const rad = a / Math.sqrt(3);
			const ang = (idx) => (idx * 2 * Math.PI) / 3;
			const A = [rad * Math.sin(ang(0)), 0, rad * Math.cos(ang(0))];
			const B = [rad * Math.sin(ang(1)), 0, rad * Math.cos(ang(1))];
			const C = [rad * Math.sin(ang(2)), 0, rad * Math.cos(ang(2))];
			return {
				A, B, C,
				O: [0, 0, 0],
				S: [0, H, 0],
				M: [(A[0] + B[0]) / 2, 0, (A[2] + B[2]) / 2]
			}[label] || [0, 0, 0];
		}

		if (shapeKey === "pyramid6") {
			const labels = ["A", "B", "C", "D", "E", "F"];
			if (label === "O") return [0, 0, 0];
			if (label === "S") return [0, H, 0];
			const pts = labels.map((_, idx) => {
				const ang = (idx * Math.PI) / 3;
				return [a * Math.sin(ang), 0, a * Math.cos(ang)];
			});
			if (label === "M") return [(pts[0][0] + pts[1][0]) / 2, 0, (pts[0][2] + pts[1][2]) / 2];
			const idx = labels.indexOf(label);
			return idx >= 0 ? pts[idx] : [0, 0, 0];
		}

		if (shapeKey === "frustum") {
			const ha = a / 2;
			const hb = b / 2;
			return {
				A: [-ha, 0, ha], B: [ha, 0, ha], C: [ha, 0, -ha], D: [-ha, 0, -ha], O: [0, 0, 0],
				"A₁": [-hb, H, hb], "B₁": [hb, H, hb], "C₁": [hb, H, -hb], "D₁": [-hb, H, -hb], "O₁": [0, H, 0]
			}[label] || [0, 0, 0];
		}

		if (shapeKey === "parallelepiped" || shapeKey === "cube") {
			const eb = shapeKey === "cube" ? a : b;
			const ec = shapeKey === "cube" ? a : H;
			const A = [0, 0, eb], A1 = [0, ec, eb];
			return {
				A, B: [a, 0, eb], C: [a, 0, 0], D: [0, 0, 0],
				"A₁": A1, "B₁": [a, ec, eb], "C₁": [a, ec, 0], "D₁": [0, ec, 0],
				M: [(A[0] + A1[0]) / 2, (A[1] + A1[1]) / 2, (A[2] + A1[2]) / 2]
			}[label] || [0, 0, 0];
		}

		if (shapeKey === "prism3") {
			const rad = a / Math.sqrt(3);
			const ang = (idx) => (idx * 2 * Math.PI) / 3;
			const A = [rad * Math.sin(ang(0)), 0, rad * Math.cos(ang(0))];
			const B = [rad * Math.sin(ang(1)), 0, rad * Math.cos(ang(1))];
			const C = [rad * Math.sin(ang(2)), 0, rad * Math.cos(ang(2))];
			return {
				A, B, C,
				"A₁": [A[0], H, A[2]], "B₁": [B[0], H, B[2]], "C₁": [C[0], H, C[2]],
				M: [(A[0] + B[0]) / 2, 0, (A[2] + B[2]) / 2]
			}[label] || [0, 0, 0];
		}

		if (shapeKey === "prism6") {
			const base = ["A", "B", "C", "D", "E", "F"];
			const top = ["A₁", "B₁", "C₁", "D₁", "E₁", "F₁"];
			let idx = base.indexOf(label);
			if (idx >= 0) {
				const ang = (idx * Math.PI) / 3;
				return [a * Math.sin(ang), 0, a * Math.cos(ang)];
			}
			idx = top.indexOf(label);
			if (idx >= 0) {
				const ang = (idx * Math.PI) / 3;
				return [a * Math.sin(ang), H, a * Math.cos(ang)];
			}
		}

		if (shapeKey === "cylinder") {
			return {
				O: [0, 0, 0], "O₁": [0, H, 0],
				A: [-R, 0, 0], B: [R, 0, 0],
				"A₁": [-R, H, 0], "B₁": [R, H, 0]
			}[label] || [0, 0, 0];
		}

		if (shapeKey === "cone") {
			return {
				O: [0, 0, 0], S: [0, H, 0],
				A: [-R, 0, 0], B: [R, 0, 0], C: [0, 0, R], D: [0, 0, -R]
			}[label] || [0, 0, 0];
		}

		if (shapeKey === "sphere") {
			return {
				O: [0, 0, 0], N: [0, R, 0], S: [0, -R, 0],
				A: [-R, 0, 0], B: [0, 0, R], C: [R, 0, 0], D: [0, 0, -R]
			}[label] || [0, 0, 0];
		}

		return [0, 0, 0];
	}

	function calcDistance(label1, label2) {
		const c1 = computeRealCoordsForShape(currentShapeKey, label1);
		const c2 = computeRealCoordsForShape(currentShapeKey, label2);
		const dx = c2[0] - c1[0];
		const dy = c2[1] - c1[1];
		const dz = c2[2] - c1[2];
		return Math.sqrt(dx * dx + dy * dy + dz * dz);
	}

	function calcTriangleArea(l1, l2, l3) {
		const a = calcDistance(l1, l2);
		const b = calcDistance(l2, l3);
		const c = calcDistance(l1, l3);
		const s = (a + b + c) / 2;
		const val = s * Math.max(0, s - a) * Math.max(0, s - b) * Math.max(0, s - c);
		return Math.sqrt(val);
	}

	function rebuildDrawnLines() {
		clearGroup(customLinesGroup);

		if (drawnPairs.length === 0) {
			drawnLinesList.innerHTML = `<span style="opacity: 0.65;">Hali chiziq tortilmagan. Shakldagi 2 ta nuqtani bosing.</span>`;
			return;
		}

		drawnLinesList.innerHTML = drawnPairs
			.map((pair, idx) => {
				const v1 = verticesMap[pair.p1];
				const v2 = verticesMap[pair.p2];
				if (!v1 || !v2) return "";

				const geo = new THREE.BufferGeometry().setFromPoints([v1.pos, v2.pos]);
				const mat = new THREE.LineBasicMaterial({ color: pair.color });
				customLinesGroup.add(new THREE.Line(geo, mat));

				const dist = calcDistance(pair.p1, pair.p2);
				const hexCss = "#" + pair.color.toString(16).padStart(6, "0");

				return `
					<div style="display: flex; justify-content: space-between; align-items: center; padding: 4px 8px; border-radius: 6px; background: rgba(15, 23, 42, 0.8);">
						<span>
							<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${hexCss};margin-right:6px;"></span>
							<strong>${pair.p1}${pair.p2}</strong> = <strong style="color:#fde047;">${dist.toFixed(2)}</strong>
						</span>
						<button type="button" data-remove-idx="${idx}" class="remove-line-btn" style="background:none;border:none;color:#f87171;cursor:pointer;font-size:13px;">✕</button>
					</div>
				`;
			})
			.join("");

		drawnLinesList.querySelectorAll(".remove-line-btn").forEach((btn) => {
			btn.addEventListener("click", () => {
				const i = Number(btn.dataset.removeIdx);
				drawnPairs.splice(i, 1);
				rebuildDrawnLines();
			});
		});
	}

	function rebuildDrawnPlanes() {
		clearGroup(customPlanesGroup);

		if (drawnPlanes.length === 0) {
			drawnPlanesList.innerHTML = `<span style="opacity: 0.65;">Ichki kesim tekisligi qo‘shilmagan.</span>`;
			return;
		}

		drawnPlanesList.innerHTML = drawnPlanes
			.map((pl, idx) => {
				const v1 = verticesMap[pl.p1];
				const v2 = verticesMap[pl.p2];
				const v3 = verticesMap[pl.p3];
				if (!v1 || !v2 || !v3) return "";

				const triGeo = new THREE.BufferGeometry().setFromPoints([v1.pos, v2.pos, v3.pos]);
				triGeo.computeVertexNormals();
				const triMat = new THREE.MeshBasicMaterial({
					color: pl.color,
					transparent: true,
					opacity: 0.35,
					side: THREE.DoubleSide,
					depthWrite: false
				});
				customPlanesGroup.add(new THREE.Mesh(triGeo, triMat));

				const borderGeo = new THREE.BufferGeometry().setFromPoints([
					v1.pos, v2.pos, v3.pos, v1.pos
				]);
				customPlanesGroup.add(
					new THREE.Line(borderGeo, new THREE.LineBasicMaterial({ color: pl.color }))
				);

				const area = calcTriangleArea(pl.p1, pl.p2, pl.p3);
				const hexCss = "#" + pl.color.toString(16).padStart(6, "0");

				return `
					<div style="display: flex; justify-content: space-between; align-items: center; padding: 4px 8px; border-radius: 6px; background: rgba(15, 23, 42, 0.8);">
						<span>
							<span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${hexCss};margin-right:6px;"></span>
							Kesim <strong>${pl.p1}${pl.p2}${pl.p3}</strong> (S ≈ <strong style="color:#f472b6;">${area.toFixed(2)}</strong>)
						</span>
						<button type="button" data-remove-plane="${idx}" class="remove-plane-btn" style="background:none;border:none;color:#f87171;cursor:pointer;font-size:13px;">✕</button>
					</div>
				`;
			})
			.join("");

		drawnPlanesList.querySelectorAll(".remove-plane-btn").forEach((btn) => {
			btn.addEventListener("click", () => {
				const i = Number(btn.dataset.removePlane);
				drawnPlanes.splice(i, 1);
				rebuildDrawnPlanes();
			});
		});
	}

	function connectTwoPoints(p1, p2) {
		if (!p1 || !p2 || p1 === p2) return;
		const exists = drawnPairs.some(
			(item) => (item.p1 === p1 && item.p2 === p2) || (item.p1 === p2 && item.p2 === p1)
		);
		if (!exists) {
			const color = LINE_COLORS[drawnPairs.length % LINE_COLORS.length];
			drawnPairs.push({ p1, p2, color });
		}
		selectedFirstVertex = null;
		highlightSelectedVertex(null);
		pointSelectStatus.textContent = `${p1}${p2} chizig‘i tortildi. Yana nuqta tanlashingiz mumkin.`;
		rebuildDrawnLines();
	}

	function addTrianglePlane(p1, p2, p3) {
		if (!p1 || !p2 || !p3) return;
		if (p1 === p2 || p2 === p3 || p1 === p3) return;
		const color = PLANE_COLORS[drawnPlanes.length % PLANE_COLORS.length];
		drawnPlanes.push({ p1, p2, p3, color });
		rebuildDrawnPlanes();
	}

	function buildShape(shapeKey) {
		currentShapeKey = shapeKey;
		clearGroup(rootGroup);
		customLinesGroup = new THREE.Group();
		customPlanesGroup = new THREE.Group();
		rootGroup.add(customLinesGroup);
		rootGroup.add(customPlanesGroup);

		verticesMap = {};
		vertexMeshes = [];
		drawnPairs = [];
		drawnPlanes = [];
		selectedFirstVertex = null;
		pointSelectStatus.textContent = "Nuqta ustiga bosing (1-nuqtani tanlang)";

		const info = STEREO_SHAPES[shapeKey];
		titleEl.textContent = info.name;
		subtitleEl.textContent = info.subtitle;
		formulasEl.innerHTML = info.formulas.map((f) => `<li>${f}</li>`).join("");

		shapeBtns.forEach((b) => {
			const active = b.dataset.shape === shapeKey;
			b.classList.toggle("btn-primary", active);
			b.classList.toggle("btn-outline", !active);
		});

		paramValues = {};
		info.params.forEach((p) => {
			paramValues[p.key] = p.defaultVal;
		});

		paramsHost.innerHTML = info.params
			.map(
				(p) => `
				<label style="display: flex; align-items: center; gap: 6px; font-size: 12px;">
					<span>${p.label}:</span>
					<input type="number" step="any" min="0.1" data-param-key="${p.key}" value="${p.defaultVal}"
						style="width: 64px; padding: 5px 8px; border-radius: 6px; border: 1px solid rgba(148,163,184,0.35); background: #0f172a; color: #fff;" />
				</label>
			`
			)
			.join("");

		paramsHost.querySelectorAll("input[data-param-key]").forEach((inp) => {
			inp.addEventListener("input", () => {
				paramValues[inp.dataset.paramKey] = Number(inp.value) || 1;
				updateStatsDisplay();
				rebuildDrawnLines();
				rebuildDrawnPlanes();
			});
		});

		updateStatsDisplay();

		const H = 2.6;
		const yBot = -H / 2;
		const yTop = H / 2;

		if (shapeKey === "pyramid4") {
			const h = 1.4;
			const geo = new THREE.ConeGeometry(h * Math.SQRT2, H, 4);
			geo.rotateY(Math.PI / 4);
			rootGroup.add(new THREE.Mesh(geo, bodyMat));
			rootGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat));

			addVertex("A", -h, yBot, h);
			addVertex("B", h, yBot, h);
			addVertex("C", h, yBot, -h);
			addVertex("D", -h, yBot, -h);
			addVertex("O", 0, yBot, 0);
			addVertex("S", 0, yTop, 0);
			addVertex("M", 0, yBot, h, true);
			addVertex("N", 0, yBot, -h, true);

			const secGeo = new THREE.BoxGeometry(1, 0.025, 1);
			sectionMesh = new THREE.Mesh(secGeo, secMat);
			sectionMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(secGeo), secEdgeMat));
			rootGroup.add(sectionMesh);

			currentUpdateSectionFn = (t) => {
				const side = h * 2 * Math.max(0.03, 1 - t);
				sectionMesh.position.y = yBot + t * H;
				sectionMesh.scale.set(side, 1, side);
			};
		} else if (shapeKey === "pyramid3") {
			const rad = 1.65;
			const pts = [];
			const pts2D = [];
			["A", "B", "C"].forEach((lbl, idx) => {
				const ang = (idx * 2 * Math.PI) / 3;
				const x = rad * Math.sin(ang);
				const z = rad * Math.cos(ang);
				pts.push([x, yBot, z]);
				pts2D.push([x, -z]);
				addVertex(lbl, x, yBot, z);
			});

			const geo = new THREE.BufferGeometry();
			const v0 = new THREE.Vector3(pts[0][0], yBot, pts[0][2]);
			const v1 = new THREE.Vector3(pts[1][0], yBot, pts[1][2]);
			const v2 = new THREE.Vector3(pts[2][0], yBot, pts[2][2]);
			const topV = new THREE.Vector3(0, yTop, 0);

			const positions = [
				v0.x, v0.y, v0.z, v1.x, v1.y, v1.z, v2.x, v2.y, v2.z,
				v0.x, v0.y, v0.z, v1.x, v1.y, v1.z, topV.x, topV.y, topV.z,
				v1.x, v1.y, v1.z, v2.x, v2.y, v2.z, topV.x, topV.y, topV.z,
				v2.x, v2.y, v2.z, v0.x, v0.y, v0.z, topV.x, topV.y, topV.z
			];
			geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
			geo.computeVertexNormals();
			rootGroup.add(new THREE.Mesh(geo, bodyMat));

			const edgePts = [
				v0, v1, v1, v2, v2, v0,
				v0, topV, v1, topV, v2, topV
			];
			rootGroup.add(
				new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(edgePts), edgeMat)
			);

			addVertex("O", 0, yBot, 0);
			addVertex("S", 0, yTop, 0);
			addVertex("M", (pts[0][0] + pts[1][0]) / 2, yBot, (pts[0][2] + pts[1][2]) / 2, true);

			const secGeo = new THREE.CylinderGeometry(rad, rad, 0.025, 3);
			sectionMesh = new THREE.Mesh(secGeo, secMat);
			rootGroup.add(sectionMesh);

			currentUpdateSectionFn = (t) => {
				const r = Math.max(0.03, 1 - t);
				sectionMesh.position.y = yBot + t * H;
				sectionMesh.scale.set(r, 1, r);
			};
		} else if (shapeKey === "pyramid6") {
			const rad = 1.6;
			const geo = new THREE.ConeGeometry(rad, H, 6);
			rootGroup.add(new THREE.Mesh(geo, bodyMat));
			rootGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat));

			const pts = [];
			["A", "B", "C", "D", "E", "F"].forEach((lbl, idx) => {
				const ang = (idx * Math.PI) / 3;
				const x = rad * Math.sin(ang);
				const z = rad * Math.cos(ang);
				pts.push([x, yBot, z]);
				addVertex(lbl, x, yBot, z);
			});
			addVertex("O", 0, yBot, 0);
			addVertex("S", 0, yTop, 0);
			addVertex("M", (pts[0][0] + pts[1][0]) / 2, yBot, (pts[0][2] + pts[1][2]) / 2, true);

			const secGeo = new THREE.CylinderGeometry(rad, rad, 0.025, 6);
			sectionMesh = new THREE.Mesh(secGeo, secMat);
			rootGroup.add(sectionMesh);

			currentUpdateSectionFn = (t) => {
				const r = Math.max(0.03, 1 - t);
				sectionMesh.position.y = yBot + t * H;
				sectionMesh.scale.set(r, 1, r);
			};
		} else if (shapeKey === "frustum") {
			const bH = 1.5;
			const tH = 0.75;
			const fH = 2.3;
			const geo = new THREE.CylinderGeometry(tH * Math.SQRT2, bH * Math.SQRT2, fH, 4);
			geo.rotateY(Math.PI / 4);
			rootGroup.add(new THREE.Mesh(geo, bodyMat));
			rootGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat));

			const yb = -fH / 2;
			const yt = fH / 2;
			addVertex("A", -bH, yb, bH);
			addVertex("B", bH, yb, bH);
			addVertex("C", bH, yb, -bH);
			addVertex("D", -bH, yb, -bH);
			addVertex("O", 0, yb, 0);
			addVertex("A₁", -tH, yt, tH);
			addVertex("B₁", tH, yt, tH);
			addVertex("C₁", tH, yt, -tH);
			addVertex("D₁", -tH, yt, -tH);
			addVertex("O₁", 0, yt, 0);

			const secGeo = new THREE.BoxGeometry(1, 0.025, 1);
			sectionMesh = new THREE.Mesh(secGeo, secMat);
			rootGroup.add(sectionMesh);

			currentUpdateSectionFn = (t) => {
				const s = (bH + (tH - bH) * t) * 2;
				sectionMesh.position.y = yb + t * fH;
				sectionMesh.scale.set(s, 1, s);
			};
		} else if (shapeKey === "parallelepiped" || shapeKey === "cube") {
			const bx = shapeKey === "cube" ? 2.1 : 2.5;
			const by = shapeKey === "cube" ? 2.1 : 1.9;
			const bz = shapeKey === "cube" ? 2.1 : 1.6;
			const geo = new THREE.BoxGeometry(bx, by, bz);
			rootGroup.add(new THREE.Mesh(geo, bodyMat));
			rootGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat));

			const hx = bx / 2;
			const hy = by / 2;
			const hz = bz / 2;
			addVertex("A", -hx, -hy, hz);
			addVertex("B", hx, -hy, hz);
			addVertex("C", hx, -hy, -hz);
			addVertex("D", -hx, -hy, -hz);
			addVertex("A₁", -hx, hy, hz);
			addVertex("B₁", hx, hy, hz);
			addVertex("C₁", hx, hy, -hz);
			addVertex("D₁", -hx, hy, -hz);
			addVertex("M", -hx, 0, hz, true);

			const secGeo = new THREE.BoxGeometry(bx, 0.025, bz);
			sectionMesh = new THREE.Mesh(secGeo, secMat);
			rootGroup.add(sectionMesh);

			currentUpdateSectionFn = (t) => {
				sectionMesh.position.y = -hy + t * by;
			};
		} else if (shapeKey === "prism3") {
			const rad = 1.65;
			const pH = 2.4;
			const pts = [];
			["A", "B", "C"].forEach((lbl, idx) => {
				const ang = (idx * 2 * Math.PI) / 3;
				const x = rad * Math.sin(ang);
				const z = rad * Math.cos(ang);
				pts.push([x, z]);
				addVertex(lbl, x, -pH / 2, z);
				addVertex(`${lbl}₁`, x, pH / 2, z);
			});

			const b0 = new THREE.Vector3(pts[0][0], -pH / 2, pts[0][1]);
			const b1 = new THREE.Vector3(pts[1][0], -pH / 2, pts[1][1]);
			const b2 = new THREE.Vector3(pts[2][0], -pH / 2, pts[2][1]);
			const t0 = new THREE.Vector3(pts[0][0], pH / 2, pts[0][1]);
			const t1 = new THREE.Vector3(pts[1][0], pH / 2, pts[1][1]);
			const t2 = new THREE.Vector3(pts[2][0], pH / 2, pts[2][1]);

			const positions = [
				b0.x, b0.y, b0.z, b1.x, b1.y, b1.z, b2.x, b2.y, b2.z,
				t0.x, t0.y, t0.z, t1.x, t1.y, t1.z, t2.x, t2.y, t2.z,
				b0.x, b0.y, b0.z, b1.x, b1.y, b1.z, t1.x, t1.y, t1.z,
				b0.x, b0.y, b0.z, t1.x, t1.y, t1.z, t0.x, t0.y, t0.z,
				b1.x, b1.y, b1.z, b2.x, b2.y, b2.z, t2.x, t2.y, t2.z,
				b1.x, b1.y, b1.z, t2.x, t2.y, t2.z, t1.x, t1.y, t1.z,
				b2.x, b2.y, b2.z, b0.x, b0.y, b0.z, t0.x, t0.y, t0.z,
				b2.x, b2.y, b2.z, t0.x, t0.y, t0.z, t2.x, t2.y, t2.z
			];
			const geo = new THREE.BufferGeometry();
			geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
			geo.computeVertexNormals();
			rootGroup.add(new THREE.Mesh(geo, bodyMat));

			const edgePts = [
				b0, b1, b1, b2, b2, b0,
				t0, t1, t1, t2, t2, t0,
				b0, t0, b1, t1, b2, t2
			];
			rootGroup.add(
				new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(edgePts), edgeMat)
			);

			addVertex("M", (pts[0][0] + pts[1][0]) / 2, -pH / 2, (pts[0][1] + pts[1][1]) / 2, true);

			const secPositions = [
				b0.x, 0, b0.z, b1.x, 0, b1.z, b2.x, 0, b2.z
			];
			const secGeo = new THREE.BufferGeometry();
			secGeo.setAttribute("position", new THREE.Float32BufferAttribute(secPositions, 3));
			secGeo.computeVertexNormals();
			sectionMesh = new THREE.Mesh(secGeo, secMat);
			const secBorder = new THREE.LineLoop(
				new THREE.BufferGeometry().setFromPoints([
					new THREE.Vector3(b0.x, 0, b0.z),
					new THREE.Vector3(b1.x, 0, b1.z),
					new THREE.Vector3(b2.x, 0, b2.z)
				]),
				secEdgeMat
			);
			sectionMesh.add(secBorder);
			rootGroup.add(sectionMesh);

			currentUpdateSectionFn = (t) => {
				sectionMesh.position.y = -pH / 2 + t * pH;
			};
		} else if (shapeKey === "prism6") {
			const rad = 1.5;
			const pH = 2.3;
			const geo = new THREE.CylinderGeometry(rad, rad, pH, 6);
			rootGroup.add(new THREE.Mesh(geo, bodyMat));
			rootGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat));

			["A", "B", "C", "D", "E", "F"].forEach((lbl, idx) => {
				const ang = (idx * Math.PI) / 3;
				const x = rad * Math.sin(ang);
				const z = rad * Math.cos(ang);
				addVertex(lbl, x, -pH / 2, z);
				addVertex(`${lbl}₁`, x, pH / 2, z);
			});

			const secGeo = new THREE.CylinderGeometry(rad, rad, 0.025, 6);
			sectionMesh = new THREE.Mesh(secGeo, secMat);
			rootGroup.add(sectionMesh);

			currentUpdateSectionFn = (t) => {
				sectionMesh.position.y = -pH / 2 + t * pH;
			};
		} else if (shapeKey === "cylinder") {
			const R = 1.25;
			const cH = 2.5;
			const geo = new THREE.CylinderGeometry(R, R, cH, 36);
			rootGroup.add(new THREE.Mesh(geo, bodyMat));
			rootGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), edgeMat));

			addVertex("O", 0, -cH / 2, 0);
			addVertex("O₁", 0, cH / 2, 0);
			addVertex("A", -R, -cH / 2, 0);
			addVertex("B", R, -cH / 2, 0);
			addVertex("A₁", -R, cH / 2, 0);
			addVertex("B₁", R, cH / 2, 0);

			const secGeo = new THREE.CylinderGeometry(R, R, 0.025, 36);
			sectionMesh = new THREE.Mesh(secGeo, secMat);
			rootGroup.add(sectionMesh);

			currentUpdateSectionFn = (t) => {
				sectionMesh.position.y = -cH / 2 + t * cH;
			};
		} else if (shapeKey === "cone") {
			const R = 1.4;
			const kH = 2.6;
			const geo = new THREE.ConeGeometry(R, kH, 36);
			rootGroup.add(new THREE.Mesh(geo, bodyMat));
			rootGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), edgeMat));

			addVertex("O", 0, -kH / 2, 0);
			addVertex("S", 0, kH / 2, 0);
			addVertex("A", -R, -kH / 2, 0);
			addVertex("B", R, -kH / 2, 0);
			addVertex("C", 0, -kH / 2, R);
			addVertex("D", 0, -kH / 2, -R);

			const secGeo = new THREE.CylinderGeometry(1, 1, 0.025, 36);
			sectionMesh = new THREE.Mesh(secGeo, secMat);
			rootGroup.add(sectionMesh);

			currentUpdateSectionFn = (t) => {
				const r = Math.max(0.04, R * (1 - t));
				sectionMesh.position.y = -kH / 2 + t * kH;
				sectionMesh.scale.set(r, 1, r);
			};
		} else if (shapeKey === "sphere") {
			const R = 1.5;
			const geo = new THREE.SphereGeometry(R, 28, 20);
			rootGroup.add(new THREE.Mesh(geo, bodyMat));
			rootGroup.add(
				new THREE.LineSegments(
					new THREE.WireframeGeometry(geo),
					new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.25 })
				)
			);

			addVertex("O", 0, 0, 0);
			addVertex("N", 0, R, 0);
			addVertex("S", 0, -R, 0);
			addVertex("A", -R, 0, 0);
			addVertex("B", 0, 0, R);
			addVertex("C", R, 0, 0);
			addVertex("D", 0, 0, -R);

			const secGeo = new THREE.CylinderGeometry(1, 1, 0.025, 36);
			sectionMesh = new THREE.Mesh(secGeo, secMat);
			rootGroup.add(sectionMesh);

			currentUpdateSectionFn = (t) => {
				const y = -R + t * (2 * R);
				const r = Math.max(0.05, Math.sqrt(Math.max(0, R * R - y * y)));
				sectionMesh.position.y = y;
				sectionMesh.scale.set(r, 1, r);
			};
		}

		if (sectionMesh) {
			sectionMesh.visible = toggleSectionChk.checked;
		}
		updateSectionFromSlider(slider.value);

		const labelsList = Object.keys(verticesMap);
		pointASelect.innerHTML = labelsList.map((l) => `<option value="${l}">${l}</option>`).join("");
		pointBSelect.innerHTML = labelsList
			.map((l, idx) => `<option value="${l}" ${idx === 1 ? "selected" : ""}>${l}</option>`)
			.join("");

		planeP1Select.innerHTML = labelsList.map((l) => `<option value="${l}">${l}</option>`).join("");
		planeP2Select.innerHTML = labelsList
			.map((l, idx) => `<option value="${l}" ${idx === 1 ? "selected" : ""}>${l}</option>`)
			.join("");
		planeP3Select.innerHTML = labelsList
			.map((l, idx) => `<option value="${l}" ${idx === 2 ? "selected" : ""}>${l}</option>`)
			.join("");

		rebuildDrawnLines();
		rebuildDrawnPlanes();
	}

	function updateSectionFromSlider(rawPercent) {
		const p = Math.max(10, Math.min(98, Number(rawPercent) || 50));
		cutValEl.textContent = `${p}%`;
		if (typeof currentUpdateSectionFn === "function") {
			currentUpdateSectionFn(p / 100);
		}
	}

	shapeBtns.forEach((btn) => {
		btn.addEventListener("click", () => buildShape(btn.dataset.shape));
	});

	autoRotateBtn.addEventListener("click", () => {
		autoRotate = !autoRotate;
		autoRotateBtn.textContent = autoRotate ? "Aylanish: Yoniq" : "Aylanish: O‘chiq";
		autoRotateBtn.classList.toggle("btn-primary", autoRotate);
		autoRotateBtn.classList.toggle("btn-outline", !autoRotate);
	});

	resetAngleBtn.addEventListener("click", () => {
		rootGroup.rotation.set(0, 0, 0);
	});

	slider.addEventListener("input", (e) => updateSectionFromSlider(e.target.value));

	toggleSectionChk.addEventListener("change", () => {
		if (sectionMesh) sectionMesh.visible = toggleSectionChk.checked;
	});

	connectPointsBtn.addEventListener("click", () => {
		connectTwoPoints(pointASelect.value, pointBSelect.value);
	});

	addPlaneBtn.addEventListener("click", () => {
		addTrianglePlane(planeP1Select.value, planeP2Select.value, planeP3Select.value);
	});

	drawPresetPlaneBtn.addEventListener("click", () => {
		const presets = STEREO_SHAPES[currentShapeKey]?.presetPlanes || [];
		presets.forEach(([p1, p2, p3]) => addTrianglePlane(p1, p2, p3));
	});

	drawAllDiagonalsBtn.addEventListener("click", () => {
		const presets = STEREO_SHAPES[currentShapeKey]?.presetDiagonals || [];
		presets.forEach(([p1, p2]) => connectTwoPoints(p1, p2));
	});

	clearLinesBtn.addEventListener("click", () => {
		drawnPairs = [];
		drawnPlanes = [];
		selectedFirstVertex = null;
		highlightSelectedVertex(null);
		pointSelectStatus.textContent = "Chiziq va kesimlar tozalandi. 1-nuqtani tanlang.";
		rebuildDrawnLines();
		rebuildDrawnPlanes();
	});

	const raycaster = new THREE.Raycaster();
	const pointer = new THREE.Vector2();
	let isDragging = false;
	let movedDistance = 0;
	let prevX = 0;
	let prevY = 0;

	const onPointerDown = (e) => {
		isDragging = true;
		movedDistance = 0;
		prevX = e.clientX;
		prevY = e.clientY;
		canvasHost.style.cursor = "grabbing";
	};

	const onPointerMove = (e) => {
		if (!isDragging) return;
		const dx = e.clientX - prevX;
		const dy = e.clientY - prevY;
		movedDistance += Math.abs(dx) + Math.abs(dy);
		rootGroup.rotation.y += dx * 0.012;
		rootGroup.rotation.x = Math.max(
			-Math.PI / 2.4,
			Math.min(Math.PI / 2.4, rootGroup.rotation.x + dy * 0.012)
		);
		prevX = e.clientX;
		prevY = e.clientY;
	};

	const onPointerUp = (e) => {
		if (isDragging && movedDistance < 6) {
			const rect = renderer.domElement.getBoundingClientRect();
			pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
			pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

			raycaster.setFromCamera(pointer, camera);
			const hits = raycaster.intersectObjects(vertexMeshes, false);
			if (hits.length > 0) {
				const clickedLabel = hits[0].object.userData.vertexLabel;
				if (!selectedFirstVertex) {
					selectedFirstVertex = clickedLabel;
					highlightSelectedVertex(clickedLabel);
					pointSelectStatus.textContent = `1-nuqta: ${clickedLabel} tanlandi. Endi 2-nuqtaga bosing.`;
				} else if (selectedFirstVertex === clickedLabel) {
					selectedFirstVertex = null;
					highlightSelectedVertex(null);
					pointSelectStatus.textContent = "Tanlov bekor qilindi. 1-nuqtani tanlang.";
				} else {
					connectTwoPoints(selectedFirstVertex, clickedLabel);
				}
			}
		}
		isDragging = false;
		canvasHost.style.cursor = "grab";
	};

	const onResize = () => {
		if (!canvasHost.isConnected) return;
		const nw = canvasHost.clientWidth || 440;
		const nh = canvasHost.clientHeight || 390;
		camera.aspect = nw / nh;
		camera.updateProjectionMatrix();
		renderer.setSize(nw, nh);
	};

	canvasHost.addEventListener("pointerdown", onPointerDown);
	window.addEventListener("pointermove", onPointerMove);
	window.addEventListener("pointerup", onPointerUp);
	window.addEventListener("resize", onResize);

	buildShape("pyramid4");

	let animId = null;
	function animate() {
		animId = requestAnimationFrame(animate);
		if (autoRotate && !isDragging) {
			rootGroup.rotation.y += 0.008;
		}
		renderer.render(scene, camera);
	}
	animate();

	activeLabCleanup = () => {
		if (animId) cancelAnimationFrame(animate);
		window.removeEventListener("pointermove", onPointerMove);
		window.removeEventListener("pointerup", onPointerUp);
		window.removeEventListener("resize", onResize);
		renderer.dispose();
	};
}

function initSubjectLabs() {
	const cards = document.querySelectorAll(".subject-card[data-subject]");
	const labPanel = document.getElementById("subjectLabPanel");
	const labBadge = document.getElementById("labBadge");
	const labTitle = document.getElementById("labTitle");
	const labDescription = document.getElementById("labDescription");
	const labContentArea = document.getElementById("labContentArea");
	const backToHubBtn = document.getElementById("backToHubBtn");

	if (!cards.length || !labPanel) return;

	cards.forEach((card) => {
		card.addEventListener("click", () => {
			const key = card.getAttribute("data-subject");
			const info = SUBJECT_DATA[key];
			if (!info) return;

			recordSubjectVisit(key);

			if (typeof activeLabCleanup === "function") {
				activeLabCleanup();
				activeLabCleanup = null;
			}

			labBadge.textContent = info.badge;
			labTitle.textContent = info.title;
			labDescription.textContent = info.description;

			labPanel.classList.remove("hidden");

			if (key === "math") {
				renderMathStereoLab(labContentArea);
			} else if (key === "chemistry") {
				renderChemistryMoleculeLab(labContentArea);
			} else {
				labContentArea.innerHTML = `
					<ul style="padding-left: 20px; display: grid; gap: 8px;">
						${info.topics.map((item) => `<li>${item}</li>`).join("")}
					</ul>
				`;
			}

			labPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
		});
	});

	if (backToHubBtn) {
		backToHubBtn.addEventListener("click", () => {
			if (typeof activeLabCleanup === "function") {
				activeLabCleanup();
				activeLabCleanup = null;
			}
			labPanel.classList.add("hidden");
		});
	}
}

document.addEventListener("DOMContentLoaded", () => {
	getUsers();
	renderUsageStatsBar();

	const entryScreen = document.getElementById("entryScreen");
	const hubScreen = document.getElementById("hubScreen");
	const navActions = document.getElementById("navActions");
	const welcomeUser = document.getElementById("welcomeUser");

	const authModal = document.getElementById("authModal");
	const authMessage = document.getElementById("authMessage");
	const openLoginBtn = document.getElementById("openLoginBtn");
	const openSignupBtn = document.getElementById("openSignupBtn");
	const closeModalBtn = document.getElementById("closeModalBtn");

	const tabButtons = document.querySelectorAll(".tab-btn");
	const loginForm = document.getElementById("loginForm");
	const signupForm = document.getElementById("signupForm");

	const startBtn = document.getElementById("startBtn");
	const demoBtn = document.getElementById("demoBtn");
	const canvasWrapper = document.getElementById("canvasWrapper");
	const logoutBtn = document.getElementById("logoutBtn");

	function setAuthMessage(text = "") {
		if (!authMessage) return;
		authMessage.textContent = text;
		authMessage.classList.toggle("hidden", !text);
	}

	function openModal(tabName = "login") {
		if (!authModal) return;
		setAuthMessage("");
		authModal.classList.remove("hidden");
		switchTab(tabName);
	}

	function closeModal() {
		if (!authModal) return;
		setAuthMessage("");
		authModal.classList.add("hidden");
	}

	function switchTab(tabName) {
		setAuthMessage("");
		tabButtons.forEach((btn) => {
			btn.classList.toggle("active", btn.dataset.tab === tabName);
		});
		if (loginForm) loginForm.classList.toggle("hidden", tabName !== "login");
		if (signupForm) signupForm.classList.toggle("hidden", tabName !== "signup");
	}

	function enterHub(userName = "Foydalanuvchi", role = "", userKey = "") {
		closeModal();
		if (entryScreen) entryScreen.classList.add("hidden");
		if (hubScreen) hubScreen.classList.remove("hidden");
		if (navActions) navActions.classList.add("hidden");

		if (welcomeUser) {
			welcomeUser.textContent = role
				? `Xush kelibsiz, ${userName} (${role})!`
				: `Xush kelibsiz, ${userName}!`;
		}

		if (userKey) {
			recordLoginUser(userKey);
		} else {
			renderUsageStatsBar();
		}
	}

	if (openLoginBtn) openLoginBtn.addEventListener("click", () => openModal("login"));
	if (openSignupBtn) openSignupBtn.addEventListener("click", () => openModal("signup"));
	if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);

	if (authModal) {
		authModal.addEventListener("click", (e) => {
			if (e.target === authModal) closeModal();
		});
	}

	tabButtons.forEach((btn) => {
		btn.addEventListener("click", () => switchTab(btn.dataset.tab));
	});

	if (startBtn) {
		startBtn.addEventListener("click", () => openModal("login"));
	}

	if (demoBtn) {
		demoBtn.addEventListener("click", () => {
			const guestKey = `guest_${Date.now()}`;
			enterHub("Mehmon", "Demo rejim", guestKey);
		});
	}

	if (canvasWrapper) {
		canvasWrapper.addEventListener("dblclick", () => {
			const guestKey = `guest_${Date.now()}`;
			enterHub("Mehmon", "Demo rejim", guestKey);
		});
	}

	if (loginForm) {
		loginForm.addEventListener("submit", (e) => {
			e.preventDefault();
			const emailEl =
				document.getElementById("loginUser") ||
				document.getElementById("loginEmail") ||
				loginForm.querySelector('input[type="email"], input[type="text"]');
			const passEl =
				document.getElementById("loginPass") ||
				document.getElementById("loginPassword") ||
				loginForm.querySelector('input[type="password"]');

			const emailInput = (emailEl?.value || "").trim().toLowerCase();
			const passInput = passEl?.value || "";

			const users = getUsers();
			const foundUser = users.find((u) => u.email.toLowerCase() === emailInput);

			if (!foundUser) {
				setAuthMessage("Bunday akkaunt topilmadi. Avval ro‘yxatdan o‘ting.");
				return;
			}

			if (foundUser.password !== passInput) {
				setAuthMessage("Parol noto‘g‘ri kiritildi.");
				return;
			}

			enterHub(foundUser.name, foundUser.role, foundUser.email.toLowerCase());
		});
	}

	if (signupForm) {
		signupForm.addEventListener("submit", (e) => {
			e.preventDefault();
			const nameEl =
				document.getElementById("signupName") ||
				signupForm.querySelector('input[type="text"]');
			const emailEl =
				document.getElementById("signupEmail") ||
				signupForm.querySelector('input[type="email"]');
			const passEl =
				document.getElementById("signupPass") ||
				document.getElementById("signupPassword") ||
				signupForm.querySelector('input[type="password"]');

			const name = (nameEl?.value || "").trim();
			const role = signupForm.querySelector('input[name="role"]:checked')?.value || "O‘quvchi";
			const email = (emailEl?.value || "").trim().toLowerCase();
			const password = passEl?.value || "";

			if (!name || !email || password.length < 6) {
				setAuthMessage("Barcha maydonlarni to‘ldiring (parol kamida 6 belgi).");
				return;
			}

			const users = getUsers();
			const exists = users.some((u) => u.email.toLowerCase() === email);
			if (exists) {
				setAuthMessage("Bu email bilan akkaunt allaqachon mavjud. Kirish bo‘limidan kiring.");
				return;
			}

			const newUser = { name, role, email, password };
			users.push(newUser);
			saveUsers(users);
			signupForm.reset();
			enterHub(newUser.name, newUser.role, newUser.email.toLowerCase());
		});
	}

	if (logoutBtn) {
		logoutBtn.addEventListener("click", () => {
			currentSessionUserKey = null;
			if (typeof activeLabCleanup === "function") {
				activeLabCleanup();
				activeLabCleanup = null;
			}
			const labPanel = document.getElementById("subjectLabPanel");
			if (labPanel) labPanel.classList.add("hidden");
			if (hubScreen) hubScreen.classList.add("hidden");
			if (entryScreen) entryScreen.classList.remove("hidden");
			if (navActions) navActions.classList.remove("hidden");
		});
	}

	const SAVE_STATE_KEY = "visusub_saved_state_v1";
	let saveToastEl = document.getElementById("visusubSaveToast");
	if (!saveToastEl) {
		saveToastEl = document.createElement("div");
		saveToastEl.id = "visusubSaveToast";
		saveToastEl.style.cssText =
			"position:fixed; right:18px; bottom:18px; z-index:9999; padding:9px 14px; border-radius:10px; background:rgba(15,23,42,0.95); color:#4ade80; border:1px solid rgba(74,222,128,0.45); font-size:12px; font-weight:600; box-shadow:0 8px 24px rgba(0,0,0,0.35); opacity:0; pointer-events:none; transition:opacity 0.2s ease;";
		document.body.appendChild(saveToastEl);
	}

	let toastTimer = null;
	function showSaveNotice(msg = "Holat saqlandi (Ctrl + S)") {
		if (!saveToastEl) return;
		saveToastEl.textContent = msg;
		saveToastEl.style.opacity = "1";
		clearTimeout(toastTimer);
		toastTimer = setTimeout(() => {
			saveToastEl.style.opacity = "0";
		}, 1800);
	}

	function saveAppSnapshot() {
		const activeShapeBtn = document.querySelector(".stereo-shape-btn.btn-primary");
		const activeMolBtn = document.querySelector(".chem-mol-btn.btn-primary");
		const cutSliderEl = document.getElementById("labCutSlider");

		const snapshot = {
			savedAt: new Date().toISOString(),
			userKey: currentSessionUserKey || null,
			activeShape: activeShapeBtn?.dataset.shape || null,
			activeMolecule: activeMolBtn?.dataset.mol || null,
			cutPercent: cutSliderEl ? Number(cutSliderEl.value) : null
		};

		try {
			localStorage.setItem(SAVE_STATE_KEY, JSON.stringify(snapshot));
			saveStats(getStats());
			showSaveNotice("Holat saqlandi (Ctrl + S)");
		} catch {
			showSaveNotice("Saqlashda xatolik yuz berdi");
		}
	}

	window.addEventListener("keydown", (e) => {
		if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
			e.preventDefault();
			saveAppSnapshot();
		}
	});

	initSubjectLabs();
});

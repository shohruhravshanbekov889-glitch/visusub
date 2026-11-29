(function () {
	const container = document.getElementById("threeContainer");
	const slider = document.getElementById("cutSlider");
	const cutValueEl = document.getElementById("cutValue");

	if (!container || typeof THREE === "undefined") return;

	const PYRAMID_HEIGHT = 3.2;
	const BASE_HALF = 1.6;

	const scene = new THREE.Scene();

	const width = container.clientWidth || 500;
	const height = container.clientHeight || 380;

	const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
	camera.position.set(3.8, 2.8, 4.2);
	camera.lookAt(0, 0, 0);

	const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
	renderer.setSize(width, height);
	renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
	container.appendChild(renderer.domElement);

	// Yorug‘liklar
	const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
	scene.add(ambientLight);

	const dirLight = new THREE.DirectionalLight(0xffffff, 0.85);
	dirLight.position.set(4, 6, 5);
	scene.add(dirLight);

	// Piramida guruhi (pastki asos y = -H/2, cho‘qqi y = +H/2)
	const pyramidGroup = new THREE.Group();
	const yBottom = -PYRAMID_HEIGHT / 2;

	// Kvadrat asosli piramida
	const coneGeo = new THREE.ConeGeometry(BASE_HALF * Math.SQRT2, PYRAMID_HEIGHT, 4);
	coneGeo.rotateY(Math.PI / 4);

	const bodyMat = new THREE.MeshStandardMaterial({
		color: 0x38bdf8,
		transparent: true,
		opacity: 0.28,
		roughness: 0.3,
		metalness: 0.1,
		side: THREE.DoubleSide,
		depthWrite: false
	});
	const bodyMesh = new THREE.Mesh(coneGeo, bodyMat);
	pyramidGroup.add(bodyMesh);

	// Piramida qirralari
	const edgesGeo = new THREE.EdgesGeometry(coneGeo);
	const edgesMat = new THREE.LineBasicMaterial({ color: 0x7dd3fc });
	const edgesMesh = new THREE.LineSegments(edgesGeo, edgesMat);
	pyramidGroup.add(edgesMesh);

	// Faqat piramida ichidagi kesim yuzasi (tashqi tekislik olib tashlandi)
	const sectionGeo = new THREE.BoxGeometry(1, 0.025, 1);
	const sectionMat = new THREE.MeshStandardMaterial({
		color: 0xd9f99d,
		emissive: 0x84cc16,
		emissiveIntensity: 0.45,
		transparent: true,
		opacity: 0.9
	});
	const sectionMesh = new THREE.Mesh(sectionGeo, sectionMat);
	pyramidGroup.add(sectionMesh);

	// Kesim yuzasining aniq chet chizig‘i
	const sectionEdgesGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 0.025, 1));
	const sectionEdgesMat = new THREE.LineBasicMaterial({ color: 0xfef08a });
	const sectionEdges = new THREE.LineSegments(sectionEdgesGeo, sectionEdgesMat);
	sectionMesh.add(sectionEdges);

	scene.add(pyramidGroup);

	function updateCut(percent) {
		const clampedPercent = Math.max(10, Math.min(98, Number(percent) || 50));
		const t = clampedPercent / 100; // 0.10 .. 0.98

		if (cutValueEl) {
			cutValueEl.textContent = `${clampedPercent}%`;
		}

		const cutY = yBottom + t * PYRAMID_HEIGHT;
		const ratio = Math.max(0.03, 1 - t);
		const sideSize = BASE_HALF * 2 * ratio;

		sectionMesh.position.y = cutY;
		sectionMesh.scale.set(sideSize, 1, sideSize);
	}

	if (slider) {
		slider.max = "98";
		updateCut(slider.value);
		slider.addEventListener("input", (e) => {
			updateCut(e.target.value);
		});
	} else {
		updateCut(50);
	}

	// Sichqoncha bilan aylantirish
	let isDragging = false;
	let prevX = 0;
	let prevY = 0;

	container.addEventListener("pointerdown", (e) => {
		isDragging = true;
		prevX = e.clientX;
		prevY = e.clientY;
	});

	window.addEventListener("pointermove", (e) => {
		if (!isDragging) return;
		const dx = e.clientX - prevX;
		const dy = e.clientY - prevY;
		pyramidGroup.rotation.y += dx * 0.01;
		pyramidGroup.rotation.x = Math.max(
			-Math.PI / 3,
			Math.min(Math.PI / 3, pyramidGroup.rotation.x + dy * 0.01)
		);
		prevX = e.clientX;
		prevY = e.clientY;
	});

	window.addEventListener("pointerup", () => {
		isDragging = false;
	});

	// Oyna o‘lchami o‘zgarganda moslash
	window.addEventListener("resize", () => {
		const w = container.clientWidth || 500;
		const h = container.clientHeight || 380;
		camera.aspect = w / h;
		camera.updateProjectionMatrix();
		renderer.setSize(w, h);
	});

	// Animatsiya sikli
	function animate() {
		requestAnimationFrame(animate);
		if (!isDragging) {
			pyramidGroup.rotation.y += 0.004;
		}
		renderer.render(scene, camera);
	}
	animate();
})();

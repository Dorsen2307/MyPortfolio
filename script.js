/*=== Анимация приветствия ===*/
const animationOfGreeting = () => {
	const helloText = "Привет.";
	const nameText = "Я Сергей";
	
	const helloElement = document.getElementById("text-hello");
	const nameElement = document.getElementById("text-name");
	const helloCursor = document.querySelector(".hello");
	const nameCursor = document.querySelector(".name");
	
	let i = 0;
	let j = 0;
	
	function typeHello() {
		if (i < helloText.length) {
			helloElement.textContent += helloText.charAt(i);
			i++;
			setTimeout(typeHello, 150);
		} else {
			helloCursor.classList.add("typing-done");
			setTimeout(typeName, 150);
		}
	}
	
	function typeName() {
		if (j < nameText.length) {
			nameElement.textContent += nameText.charAt(j);
			j++;
			setTimeout(typeName, 150);
		} else {
			nameCursor.classList.add("typing-done");
			setTimeout(animateCodeBlocksSequentially, 500);
		}
	}

// === Анимация блоков кода по очереди ===
	function animateCodeBlocksSequentially() {
		const blocks = document.querySelectorAll(".block-code");
		
		const animateBlock = (index) => {
			if (index >= blocks.length) return;
			
			const block = blocks[index];
			block.classList.add("expanded");
			
			// Анимация строк внутри текущего блока
			const lines = block.querySelectorAll("p");
			lines.forEach((line, lineIndex) => {
				setTimeout(() => {
					line.style.opacity = "1";
					line.style.transform = "translateX(0)";
				}, lineIndex * 450);
			});
			
			// Задержка перед следующим блоком (зависит от количества строк)
			const blockDuration = 800 + lines.length * 150 + 400;
			
			setTimeout(() => animateBlock(index + 1), blockDuration);
		}
		
		animateBlock(0);
	}
	
	typeHello();
};


/*=== Ленивая загрузка блоков проектов с анимацией ===*/
const initLazyLoading = () => {
	const workBlocks = document.querySelectorAll(".block-works-list");
	
	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("visible");
					observer.unobserve(entry.target); // Один раз
				}
			});
		},
		{
			threshold: 0.3, // Анимация запускается, когда 30% блока в зоне видимости
			rootMargin: "0px 0px -50px 0px",
		}
	);
	
	workBlocks.forEach((block) => observer.observe(block));
};


/*=== Drag-scroll для слайдера ===*/
function initDragScroll() {
	const slider = document.querySelector('.slider');
	let isDown = false;
	let startX;
	let scrollLeft;
	
	slider.addEventListener('mousedown', (e) => {
		if (e.target.tagName === 'IMG') {
			e.preventDefault(); // Блокируем drag у изображений
		}
		isDown = true;
		slider.classList.add('active');
		startX = e.pageX - slider.offsetLeft;
		scrollLeft = slider.scrollLeft;
	});
	
	slider.addEventListener('mouseleave', () => {
		isDown = false;
		slider.classList.remove('active');
	});
	
	slider.addEventListener('mouseup', () => {
		isDown = false;
		slider.classList.remove('active');
	});
	
	slider.addEventListener('mousemove', (e) => {
		if (!isDown) return;
		e.preventDefault();
		const x = e.pageX - slider.offsetLeft;
		const walk = (x - startX) * 2; // Скорость прокрутки
		slider.scrollLeft = scrollLeft - walk;
	});
}



// Запуск всех анимаций после загрузки DOM
document.addEventListener("DOMContentLoaded", () => {
	animationOfGreeting();
	setTimeout(initLazyLoading, 1000);
	initDragScroll();
})
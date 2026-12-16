// 1. function 函式用法
function hello(title) {
	const greetingEl = document.getElementById("greeting");
	if (greetingEl) {
		greetingEl.textContent = title;
	}
}
hello("張誠翰的期末報告");

// 2. Class 類別與物件實例
class Person {
	constructor(name, age, gender, skill) {
		this.name = name;
		this.age = age;
		this.gender = gender;
		this.skill = skill;
	}

	bio() {
		const skillText = Array.isArray(this.skill)
			? this.skill.join("、")
			: this.skill;
		alert("我是" + this.name + "!今年" + this.age + "歲!" + "我喜歡" + skillText);
	}
}

let a = ["上程式設計", "聽老師上課", "聽老師播的音樂"];
let b = ["聽音樂", "打麻將", "喝酒"];
let person1 = new Person("小誠", 19, "男", a);
let person2 = new Person("小翰", 19, "男", b);

const members = [person1, person2];
const memberListEl = document.getElementById("member-list");

members.forEach((person) => {
	const btn = document.createElement("button");
	btn.type = "button";
	btn.className = "member-btn";
	btn.textContent = `${person.name} (${person.age}歲) - 自我介紹`;
	btn.addEventListener("click", () => person.bio());
	memberListEl.appendChild(btn);
});

// 3. 訊息看板（setInterval / clearInterval）
let cnt = 0;
let msg = ["大家好!", "這是我的期末報告", "我想要高分!"];

function com() {
	document.getElementById("ncyu").innerHTML = msg[cnt % msg.length];
	cnt = cnt + 1;
}

com(); // 進頁面先顯示第一則，不用等 1 秒
let timer = setInterval(com, 1000);

function stopMsg() {
	clearInterval(timer);
	timer = null;
}

function resumeMsg() {
	if (!timer) {
		timer = setInterval(com, 1000);
	}
}

// 4. 圖片輪播
let i = 0;
let imgArr = [
	"https://han3995.github.io/ncyu/小波1.jpg",
	"https://han3995.github.io/ncyu/小波2.jpg",
	"https://han3995.github.io/ncyu/小波3.jpg"
];

function showImg() {
	document.getElementById("ico").src = imgArr[i];
	i = (i + 1) % imgArr.length;
}

function show() {
	showImg(); // 立即顯示第一張
	setInterval(showImg, 2000);
}

show();

// 5. 鼠標事件 mouseover & mouseout
let ncyuLogo = document.getElementById("logo");
ncyuLogo.addEventListener("mouseover", function () {
	this.src = "https://han3995.github.io/ncyu/lulu 豬2.jpg";
});
ncyuLogo.addEventListener("mouseout", function () {
	this.src = "https://han3995.github.io/ncyu/lulu 豬.jpg";
});
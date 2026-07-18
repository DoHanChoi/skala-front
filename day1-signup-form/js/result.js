const params = new URLSearchParams(window.location.search);

const fields = [
	{ key: "name", label: "이름" },
	{ key: "userId", label: "아이디" },
	{ key: "email", label: "이메일" },
	{ key: "phone", label: "전화번호" },
	{ key: "birth", label: "생년월일" },
	{ key: "gender", label: "성별" },
	{ key: "interest", label: "관심분야", multi: true },
	{ key: "region", label: "지역" },
	{ key: "intro", label: "자기소개" },
];

const tbody = document.getElementById("result-body");

fields.forEach((field) => {
	const value = field.multi
		? params.getAll(field.key).join(", ")
		: params.get(field.key);

	const tr = document.createElement("tr");

	const th = document.createElement("th");
	th.textContent = field.label;

	const td = document.createElement("td");
	td.textContent = value && value.trim() !== "" ? value : "-";

	tr.append(th, td);
	tbody.append(tr);
});

const name = params.get("name");
const welcomeMsg = document.getElementById("welcome-msg");
welcomeMsg.textContent = name
	? `${name}님, 회원가입이 완료되었습니다!`
	: "회원가입이 완료되었습니다!";

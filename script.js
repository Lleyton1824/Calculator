let numbers = document.querySelectorAll(".number");
let operators = document.querySelectorAll(".operator");
let equalto = document.querySelector(".equalto");
let clear = document.querySelector(".clear");
let backspace = document.querySelector(".backspace");
let plusMinus = document.querySelector(".plusminus");
let percentage = document.querySelector(".percentage");
let dot = document.querySelector(".dot");
let display = document.querySelector(".display");
let output = document.querySelector(".output");

let equaltoPressed = false;

//Event Listener
for (let i = 0; i < numbers.length; i++) {
    numbers[i].addEventListener("click", function () {
        if(equaltoPressed) {
            display.textContent = "";
            equaltoPressed = false;
        }
        if (
			"0123456789.+-×÷".includes(
				display.textContent[display.textContent.length - 1]
			) ||
			display.textContent == ""
		) {
			display.textContent += this.textContent;
        }
        evaluate();
	});
}
for (let i = 0; i < operators.length; i++) {
	operators[i].addEventListener("click", function () {
		if (display.textContent !== "." && display.textContent !== "") {
			equaltoPressed = false;
			if ("+-×÷".includes(display.textContent[display.textContent.length - 1]))
				display.textContent =
					display.textContent.substring(0, display.textContent.length - 1) +
					this.textContent;
			else display.textContent += this.textContent;
		}
	});
}

equalto.addEventListener("click", function () {
	if (output.textContent !== "") {
		display.textContent = output.textContent;
		output.textContent = "";
		equaltoPressed = true;
	}
});

clear.addEventListener("click", function () {
	equaltoPressed = false;
	display.textContent = "";
	output.textContent = "";
});

backspace.addEventListener("click", function () {
	equaltoPressed = false;
	display.textContent = display.textContent.slice(0, -1);
	evaluate();
});

plusMinus.addEventListener("click", function () {
	//This "if" will restrict evaluate() if the display is of the type "-." or "."
	if (display.textContent !== ".") {
		equaltoPressed = false;
		let expression = display.textContent;
		let flag = true;

		for (let i = expression.length - 1; i >= 0; i--) {
			if ("+-×÷".includes(expression[i])) {
				if (expression[i] !== "-")
					expression =
						expression.substring(0, i + 1) +
						"-" +
						expression.substring(i + 1);
				else if ("+-×÷".includes(expression[i - 1]) || i - 1 < 0)
					expression =
						expression.substring(0, i) +
						expression.substring(i + 1);
				else
					expression =
						expression.substring(0, i) +
						"+" +
						expression.substring(i + 1);
				flag = false;
				break;
			}
		}

		if (flag) expression = "-" + expression;
		display.textContent = expression;
		evaluate();
	}
});

percentage.addEventListener("click", function () {
	equaltoPressed = false;
	let expression = display.textContent;
    // Split the expression by operators to isolate the last number
	let parts = expression.split(/([+\-×÷])/);
	let last = parts.pop();

	if (last !== "" && last !== ".") {
		let val = parseFloat(last);
		let newVal = val / 100;
		parts.push(newVal);
		display.textContent = parts.join("");
		evaluate();
	}
});

dot.addEventListener("click", function () {
	if (equaltoPressed) {
		display.textContent = "";
		equaltoPressed = false;
	}
	let start = 0;
	for (let i = display.textContent.length - 1; i >= 0; i--) {
		if ("+-×÷".includes(display.textContent[i])) {
			start = i + 1;
			break;
		}
	}
	if (
		!display.textContent
			.substring(start)
			.includes(".")
	)
		display.textContent += ".";
});

//Functions
function evaluate() {
	let expression = display.textContent;

    expression = expression.replace(/×/g, "*");
    expression = expression.replace(/÷/g, "/");
	
	const tempFunc = (exp) => {
		return new Function(`return ${exp}`)();
	};
	
	if (
		"0123456789.".includes(expression[expression.length - 1]) &&
		tempFunc(expression) !== expression
	) {
		
		output.textContent = tempFunc(expression);
	} else output.textContent = "";
}

// Adding click animation

document.querySelectorAll(".row div").forEach((el) => {
	el.addEventListener("click", function () {
		this.classList.add("click-effect");
		setTimeout(() => {
			this.classList.remove("click-effect");
		}, 100);
	});
});
// VIMP: In addEventListener you cannot use an arrow function because then the "this" keyword won't work as expected.

// Add Keyboard Support for Desktop/Cross-platform compatibility
document.addEventListener("keydown", (e) => {
	const key = e.key;

	if (key >= "0" && key <= "9") {
		numbers.forEach((btn) => {
			if (btn.textContent === key) btn.click();
		});
	} else if (key === "+" || key === "-") {
		operators.forEach((btn) => {
			if (btn.textContent === key) btn.click();
		});
	} else if (key === "*") {
		operators.forEach((btn) => {
			if (btn.textContent === "×") btn.click();
		});
	} else if (key === "/") {
		operators.forEach((btn) => {
			if (btn.textContent === "÷") btn.click();
		});
	} else if (key === "Enter" || key === "=") {
		equalto.click();
	} else if (key === "Backspace") {
		backspace.click();
	} else if (key === "Escape") {
		clear.click();
	} else if (key === ".") {
		dot.click();
	} else if (key === "%") {
		percentage.click();
	}
});

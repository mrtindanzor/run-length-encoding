import { ValidationError } from "./errors";

export function compress(text: string) {
	const textCase = validateText(text);

	let result = "";
	let previousLetter = "";
	let letterCount = 0;

	for (const currentLetter of textCase) {
		if (!letterCount && !currentLetter?.trim()) {
			result = `${result}${currentLetter}`;
			previousLetter = "";
			letterCount = 0;
			continue;
		}

		if (currentLetter !== previousLetter) {
			if (previousLetter.trim()) {
				result = `${result}${letterCount}`;
				letterCount = 0;
			}

			letterCount = 1;
			previousLetter = currentLetter;
			result = `${result}${currentLetter}`;
			continue;
		}

		if (currentLetter === previousLetter) {
			letterCount++;
		}
	}
	if (letterCount) {
		result = `${result}${letterCount}`;
	}

	return result;
}

export function decompress(text: string) {
	const textCase = validateText(text);

	let result = "";
	let letterCount = "";
	let hightlightedLetter = "";

	const updateHightlightedTextCount = () => {
		result = `${result}${multiplyText(hightlightedLetter, Number(letterCount))}`;
		hightlightedLetter = "";
		letterCount = "";
	};

	for (const letter of textCase) {
		if (!letter?.trim() && !hightlightedLetter) {
			result = `${result}${letter}`;
			letterCount = "";
		}

		const isDigit = /\d/.test(letter);
		if (isDigit) {
			letterCount += letter;
			continue;
		}

		if (letterCount) updateHightlightedTextCount();

		hightlightedLetter = letter;
		letterCount = "";
	}

	if (letterCount) updateHightlightedTextCount();
	return `${result}${hightlightedLetter}`;
}

export function multiplyText(letter: string, amount: number) {
	amount = amount || 1;

	let result = "";

	for (let i = 0; i < amount; i++) {
		result = `${result}${letter}`;
	}

	return result;
}

export function print(...args: unknown[]) {
	console.log(...args);
}

export function validateText(text: string) {
	if (typeof text !== "string")
		throw new ValidationError(`Expected a string, received ${typeof text}`);

	return text;
}

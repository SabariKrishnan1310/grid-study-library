import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

for (const tier of ["academic", "revision", "recall"]) {
  test(`Hindi R3 ${tier} includes all prescribed topics`, () => {
    const text = readFileSync(`content/chapters/grade-9-hindi-r3-reviewed-grid-${tier}.md`, "utf8");
    for (const topic of ["वर्णमाला", "संज्ञा", "कंजूस और सोना"]) assert.ok(text.includes(topic), topic);
    assert.doesNotMatch(text, /नए इलाके में|खुशबू रचते हैं हाथ/);
  });
  test(`Kannada R3 ${tier} preserves the stated lesson and flags the unclear poem`, () => {
    const text = readFileSync(`content/chapters/grade-9-kannada-r3-reviewed-grid-${tier}.md`, "utf8");
    assert.match(text, /ಆದರ್ಶ ಮಾನವ ವ್ಯಕ್ತಿತ್ವ/);
    assert.match(text, /ಶೀರ್ಷಿಕ/);
    assert.match(text, /ದೃಢಪಟ್ಟಿಲ್ಲ|optional annual reading only|ಶಾಲೆಯ ಮೂಲ/);
  });
}

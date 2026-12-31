// Phone numbers in a sentence, so the website and the app can show each one whole and call
// it with a tap. Emergency numbers of three digits stay as text: nobody should ring 999 by
// brushing the screen.

const NUMBER = /(?<!\d)(08 08 16 89 111|0800 1111|116 123|0\d{4} \d{6}|0\d{3} \d{3,4} \d{3,4})(?!\d)/;

export type Piece = { text: string; phone?: string };

/** The sentence in pieces. A piece with `phone` is a number: what to show, and what to dial. */
export function pieces(sentence: string): Piece[] {
  return sentence
    .split(NUMBER)
    .map((text, i) => (i % 2 ? { text: text.replace(/ /g, '\u00a0'), phone: text.replace(/ /g, '') } : { text }))
    .filter((piece) => piece.text !== '');
}

// Phone numbers in a sentence, so the website and the app can show each one whole and call
// it with a tap. Emergency numbers of three digits stay as text: nobody should call 999 by
// brushing the screen. The one web address said in a sentence, the list of helplines for
// people outside the UK, opens with a tap too.

const NUMBER = /((?<!\d)(?:\+44 \d\d \d{4} \d{4}|08 08 16 89 111|0808 80 10 100|0800 1111|116 (?:123|000)|0\d{2} \d{4} \d{4}|0\d{4} \d{6}|0\d{3} \d{3,4} \d{3,4})(?!\d)|findahelpline\.com)/;

export type Piece = { text: string; phone?: string; web?: string };

/** The sentence in pieces. `phone` is a number: what to show, and what to dial. `web` is an address to open. */
export function pieces(sentence: string): Piece[] {
  return sentence
    .split(NUMBER)
    .map((text, i): Piece => {
      if (i % 2 === 0) return { text };
      if (!/^[\d+]/.test(text)) return { text, web: `https://${text}/` };
      return { text: text.replace(/ /g, '\u00a0'), phone: text.replace(/ /g, '') };
    })
    .filter((piece) => piece.text !== '');
}

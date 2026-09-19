# Design

The site is a stationery suite laid out on a powder-blue table.

## World
- **Ground** `#c3d1e7` with fine grain and paper fibre texture (SVG turbulence, data URIs in `styles.css`).
- **Envelope** stock `#cbd8ec`, flap `#d4e0f1` (lit), side pockets `#c1cfe6` (shaded), liner `#22335a` with a white sprig motif.
- **Cards** cotton white `#fbfbf9`, letterpressed in navy `#1f2c4a`; secondary text `#44557a`. Rules are navy at 26% alpha, often doubled (border + inset outline) like an engraved frame.
- **Vellum**: the couple's note is translucent paper overlapping the schedule card.
- Cards sit at small tilts (−1.3° to 1.4°) and settle onto the table as they scroll in.

## Type
- **Bodoni Moda** (optical sizing) for everything roman: spaced uppercase for names and labels, italic for the invitation wording.
- **Pinyon Script** for the monogram, card titles and signatures.

## Envelope
Built from clipped layers inside a `container-type: size` button: liner, letter,
pocket (left, right, bottom flaps), top flap (3D `rotateX`, front and liner-back
faces), embossed monogram, hint. `main.js` steps through
`is-lifting → is-flap-open → is-flap-behind → is-letter-out → is-leaving`.
Full-bleed on phones; an object with a drop shadow on wider screens.

## Layout
Single column up to 1000px. Above that, two columns: the invitation is sticky on
the left while the other cards pass on the right.

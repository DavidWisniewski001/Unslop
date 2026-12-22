# Imagery

Read this only when a page really needs a picture. App screens rarely do, and no picture is a good answer.

## Choose the cheapest true picture

Go down the list and stop at the first one that is available:

1. **The product itself.** A real screenshot or recording, cropped to the part being discussed, large enough to read.
2. **What the customer already has.** Their photos of the shop, the team, the dish, the machine. Ask for them.
3. **The data.** A real chart, map or document, drawn in the page's own type and color.
4. **A simple drawing in SVG or CSS** that explains a mechanism, such as how two parts connect.
5. **An illustration or photo made for the page.** Commissioned, licensed, or generated.

Cut a picture that would suit an unrelated company just as well: blobs, floating spheres, mesh gradients, glowing grids, abstract waves, stock handshakes.

## Honesty

- Do not present a generated person as a customer or a member of staff, or a generated room as the real premises.
- Do not mock up a feature that the product lacks.
- Sample data in a screenshot is labeled as sample data when a visitor could take it for a result.

## Generating one

Generation usually costs money, so show the user the service, the number of images and the prompt, and wait for a yes. With no image tool, hand over the prompt and leave a labeled gap of the right size.

A useful prompt answers these in plain sentences:

- What is in the picture, and which part of this business does it come from?
- Where does the camera stand, and how much empty room does the text need?
- What is the light, and which two or three page colors should appear?
- What must not appear? Lettering, logos and interface parts nearly always go wrong.

Look at the result at full size. Check hands, text, repeated shapes and edges. If the page needs several pictures, keep the light and the viewpoint the same across them.

## Placing it

- Crop for each layout. A wide hero is often useless on a phone.
- Export at twice the displayed width at most, as AVIF or WebP with a fallback. Set `width` and `height` so the page does not jump.
- The first large picture loads eagerly. The ones further down use `loading="lazy"`.
- Text over a photo needs its own solid area or a scrim, checked against the brightest part of the photo.
- Write `alt` for what the picture tells the reader. A picture that tells them nothing gets `alt=""`, and is also a candidate for removal.

## Treating a picture

One treatment can tie mixed photos to a page. Use it on purpose, on one kind of image, and keep faces and products recognizable.

- **Shared tint.** Desaturate with `filter: grayscale(1)` and lay a brand color over it with `mix-blend-mode: multiply` or `screen`.
- **Coarse print.** Process the file ahead of time with a halftone or dither in an image editor. A static file costs less than a live effect.
- **Soft edge.** Fade one side with `mask-image: linear-gradient(...)` where the picture meets text.

Leave out anything that runs constantly in a canvas, follows the pointer, or needs a graphics library for one image. If the untreated picture works as well, use that.

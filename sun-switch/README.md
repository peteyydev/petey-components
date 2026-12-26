# sun-switch

A dark mode switch with a sun on it. There are two versions. Each is one JavaScript file with nothing to install.

| | File | What he does | Size |
| --- | --- | --- | --- |
| **From the video** | `sun-switch.js` | Says no, pretends to be asleep, puts sunglasses on, gets angry and punches your cursor. He goes to bed on the fourth click. | 31 KB |
| **Simple** | `sun-switch-simple.js` | One click for dark, one click for light. He waves when you hover, hops off the hill to go to bed, and the moon snores. | 16 KB |

Open `demo.html` in a browser to try both.

## Use it

The one from the video:

```html
<script src="sun-switch.js" defer></script>
<sun-switch stubborn></sun-switch>
```

Leave out `stubborn` and he goes to bed on the first click, with the full animation.

The simple one:

```html
<script src="sun-switch-simple.js" defer></script>
<sun-switch-simple></sun-switch-simple>
```

## Make your page follow it

Both versions put `data-theme="dark"` or `data-theme="light"` on the `<html>` element. Your CSS does the rest:

```css
:root { --bg: #fff; --text: #111; }
:root[data-theme=dark] { --bg: #0b0b10; --text: #f4f4f6; }
body { background: var(--bg); color: var(--text); }
```

## Options

| Option | What it does | Works on |
| --- | --- | --- |
| `stubborn` | He fights you before he goes | `sun-switch` |
| `remember` | Keeps the choice for the next visit | both |
| `page="#id"` | Switches that element instead of the whole page. For `sun-switch`, give the element `position: relative` | both |
| `--night` | Your dark background colour, set in CSS on the page, so his fade lands on it | `sun-switch` |

Set the size with CSS: `sun-switch { width: 92px; }`

To run your own code when the theme changes:

```js
addEventListener('change', (e) => {
  if (e.target.matches('sun-switch, sun-switch-simple')) console.log(e.detail.theme);
});
```

Without a saved choice, they start on whatever the visitor's computer is set to. With `stubborn` he always starts light.

If you use `remember`, put this in your `<head>` so a dark page doesn't flash white while it loads:

```html
<script>
  if (localStorage.theme) document.documentElement.dataset.theme = localStorage.theme;
</script>
```

Both work with a keyboard, are announced as a switch by screen readers, and skip the movement for people who have reduced motion turned on.

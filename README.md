# Currency Converter — محول العملات

An Arabic (RTL) currency converter for EGP, USD, EUR and AED with a clean, focused interface.

> Despite the repository name, this is a currency converter demo — it does
> not connect to any bank, and the exchange rates are **static reference
> values** in [`js/converter.js`](js/converter.js), not live market rates.

## Features

- **Instant conversion** — converts live as you type, with a swap button
  and the unit rate shown next to the result.
- **Validated input** — zero, negative, empty and non-finite amounts are
  rejected; results are formatted with `Intl.NumberFormat` (ar-EG).
- **Arabic RTL UI** — fully right-to-left layout with Arabic labels.
- **Dependency-free** — plain HTML, CSS and JavaScript.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Tests

```bash
node --test tests/converter.test.js
```

## Author

**Ahmed Farag** — Computer & Telecommunication Engineering student, Mansoura National University.
[GitHub](https://github.com/bashmohandes-ahmed) · [Portfolio](https://bashmohandes-ahmedgithubio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ahmed-f-208266329/)

## License

MIT — see [LICENSE](LICENSE).


# LotusFLR-1.0.1.

A responsive network operations console for LotusXRP, built with accessible HTML, CSS, JavaScript, and a dependency-free Node server.

## Features

- Live-style ledger, throughput, fee, and network-health metrics
- Searchable transaction ledger
- Validator node and regional availability registry
- 7, 30, and 90-day activity views
- Ledger explorer and console preferences
- Light and dark themes
- Text report export
- Responsive desktop and mobile layouts

## Run locally

```bash
npm start
```

Open `http://localhost:4173`.

## Development

```bash
npm run dev
npm test
npm run lint
```

The app uses demo network data and is ready to connect to a live XRPL endpoint through `src/app.js`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md)

## Security

See [SECURITY.md](SECURITY.md)

## License

MIT

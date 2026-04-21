# TableFlow

TableFlow is a lightweight JavaScript library that adds sorting, search and filtering to HTML tables using a simple class API.

## Features

- Column sorting
- Text search
- Category filters (select)
- Checkbox and radio filters
- Programmatic API for custom behaviors

## Installation

```bash
npm install tableflow
```

## Quick Start

```html
<table id="users" data-sortable="true">
  <thead>
    <tr>
      <th>Name</th>
      <th data-sort-attr="age">Age</th>
    </tr>
  </thead>
  <tbody>
    <tr data-age="32"><td>Ana</td><td>32</td></tr>
    <tr data-age="25"><td>Bruno</td><td>25</td></tr>
  </tbody>
</table>

<input data-tableflow-search-to="#users" placeholder="Search..." />

<script src="./dist/tableflow.min.js"></script>
<script>
  const table = new TableFlow('#users', { sortable: true });
</script>
```

## Development

- Build library: npm run build
- Watch mode: npm run dev
- Run docs locally: npm run docs:dev
- Build docs: npm run docs:build
- Deploy docs to GitHub Pages: npm run docs:deploy

## Documentation

- Local docs path: docs/
- GitHub Pages URL:
  https://alison4kk.github.io/table-flow/

## Demo

Open demo.html in your browser to test the current examples.

## License

MIT

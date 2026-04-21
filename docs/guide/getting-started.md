# Getting Started

## Install

npm install tableflow

## Basic Setup

Add a table and optional controls:

```html
<input data-tableflow-search-to="#users" placeholder="Search..." />

<select data-tableflow-filter-to="#users" data-filter-attr="estado">
  <option value="">All states</option>
  <option value="SP">SP</option>
  <option value="RJ">RJ</option>
</select>

<table id="users" data-sortable="true">
  <thead>
    <tr>
      <th>Name</th>
      <th data-sort-attr="idade">Age</th>
      <th data-sort-attr="estado">State</th>
    </tr>
  </thead>
  <tbody>
    <tr data-idade="32" data-estado="SP"><td>Ana</td><td>32</td><td>SP</td></tr>
    <tr data-idade="25" data-estado="RJ"><td>Bruno</td><td>25</td><td>RJ</td></tr>
  </tbody>
</table>
```

Then initialize the class:

```html
<script src="/dist/tableflow.min.js"></script>
<script>
  const table = new TableFlow('#users', {
    sortable: true
  });
</script>
```

## Local Development

- npm run build
- npm run dev
- npm run docs:dev

## Notes for GitHub Pages

This project is configured as a project page using base /table-flow/.
If your repository name changes, update docs/.vitepress/config.mjs.

# Simple Basics

This example shows the smallest possible setup with sorting and search.

## HTML

```html
<input data-tableflow-search-to="#basic-table" placeholder="Search..." />

<table id="basic-table" data-sortable="true">
  <thead>
    <tr>
      <th>Name</th>
      <th data-sort-attr="age">Age</th>
    </tr>
  </thead>
  <tbody>
    <tr data-age="21"><td>Liam</td><td>21</td></tr>
    <tr data-age="33"><td>Sophia</td><td>33</td></tr>
    <tr data-age="27"><td>Mateo</td><td>27</td></tr>
  </tbody>
</table>

<script src="https://cdn.jsdelivr.net/gh/alison4kk/table-flow@latest/dist/tableflow.min.js"></script>
<script>
  new TableFlow('#basic-table', { sortable: true });
</script>
```

## What this demonstrates

1. Search binding via `data-tableflow-search-to`.
2. Sorting by clicking table headers.
3. Numeric sorting using `data-sort-attr` and row `data-*` attributes.

## Next

- [Complex Directory Example](/examples/complex-directory)
- [API Reference](/guide/api)

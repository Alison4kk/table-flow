# Getting Started

## Install

```bash
npm install tableflow
```

## Or Use CDN

```html
<script src="https://cdn.jsdelivr.net/gh/alison4kk/table-flow@latest/dist/tableflow.min.js"></script>
```

## Basic Setup

Create a table with sortable headers and one search field:

```html
<input data-tableflow-search-to="#users" placeholder="Search users..." />

<table id="users" data-sortable="true">
  <thead>
    <tr>
      <th>Name</th>
      <th data-sort-attr="age">Age</th>
      <th data-sort-attr="role">Role</th>
    </tr>
  </thead>
  <tbody>
    <tr data-age="32" data-role="Admin"><td>Ana</td><td>32</td><td>Admin</td></tr>
    <tr data-age="25" data-role="User"><td>Bruno</td><td>25</td><td>User</td></tr>
  </tbody>
</table>
```

Initialize TableFlow:

```html
<script src="https://cdn.jsdelivr.net/gh/alison4kk/table-flow@latest/dist/tableflow.min.js"></script>
<script>
  const table = new TableFlow('#users', { sortable: true });
</script>
```

## Add A Select Filter

```html
<select data-tableflow-filter-to="#users" data-filter-attr="role">
  <option value="">All roles</option>
  <option value="Admin">Admin</option>
  <option value="User">User</option>
</select>
```

TableFlow reads `data-tableflow-filter-to` and applies filtering automatically.

## Common Pitfalls

1. Missing `tbody` in your table.
2. Wrong selector passed to `new TableFlow(...)`.
3. Data attribute name mismatch (example: `data-role` vs `data-filter-attr="role"`).
4. Script loaded after usage (always load the library before `new TableFlow(...)`).

## Local Development


```bash
npm run build
npm run dev
npm run docs:dev
```

## Next Steps

- [API Reference](/guide/api)
- [Simple Basics Example](/examples/simple-basics)
- [Complex Directory Example](/examples/complex-directory)

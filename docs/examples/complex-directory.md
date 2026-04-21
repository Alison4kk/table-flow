# Complex Example: Directory

This example combines search, sorting, category filters and checkbox filters for a realistic team directory.

## Use Case

- Large employee table
- Find by text
- Filter by department and active status
- Sort by salary or age

## Markup

```html
<input data-tableflow-search-to="#directory-table" placeholder="Search name, role or city..." />

<select data-tableflow-filter-to="#directory-table" data-filter-attr="department">
  <option value="">All departments</option>
  <option value="Engineering">Engineering</option>
  <option value="Design">Design</option>
  <option value="Operations">Operations</option>
</select>

<label>
  <input
    type="checkbox"
    data-tableflow-filter-to="#directory-table"
    data-filter-attr="active"
    data-filter-value="true"
  />
  Active only
</label>

<table id="directory-table" data-sortable="true">
  <thead>
    <tr>
      <th>Name</th>
      <th data-sort-attr="age">Age</th>
      <th data-sort-attr="salary">Salary</th>
      <th data-sort-attr="department">Department</th>
      <th data-sort-attr="city">City</th>
    </tr>
  </thead>
  <tbody>
    <tr data-age="29" data-salary="7200" data-department="Engineering" data-city="Sao Paulo" data-active="true">
      <td>Anna Silva</td><td>29</td><td>7200</td><td>Engineering</td><td>Sao Paulo</td>
    </tr>
    <tr data-age="35" data-salary="6500" data-department="Design" data-city="Rio" data-active="false">
      <td>Bruno Costa</td><td>35</td><td>6500</td><td>Design</td><td>Rio</td>
    </tr>
    <tr data-age="31" data-salary="8100" data-department="Engineering" data-city="Recife" data-active="true">
      <td>Carla Mendes</td><td>31</td><td>8100</td><td>Engineering</td><td>Recife</td>
    </tr>
  </tbody>
</table>

<script src="https://cdn.jsdelivr.net/gh/alison4kk/table-flow@latest/dist/tableflow.min.js"></script>
<script>
  new TableFlow('#directory-table', { sortable: true });
</script>
```

## Why this is complex

1. Multiple filter sources are active at the same time.
2. Search + filters + sort can all be combined.
3. Numeric and string sorting are used in one table.

## Recommended Enhancements

- Add radio filters for role level.
- Add initial sort with `data-initial-sort-attr`.
- Add custom filter for salary range.

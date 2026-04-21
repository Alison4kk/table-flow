# Complex Example: Analytics

This example focuses on programmatic extension using `addCustomFilter` and `addFilterElement`.

## Use Case

- Metrics dashboard table
- Threshold filters controlled by input elements
- Runtime custom filtering logic

## Markup + Script

```html
<label>
  Min score:
  <input id="min-score" type="range" min="0" max="100" value="0" />
</label>

<table id="analytics-table" data-sortable="true">
  <thead>
    <tr>
      <th>Metric</th>
      <th data-sort-attr="score">Score</th>
      <th data-sort-attr="category">Category</th>
    </tr>
  </thead>
  <tbody>
    <tr data-score="91" data-category="Growth"><td>Retention</td><td>91</td><td>Growth</td></tr>
    <tr data-score="63" data-category="Quality"><td>Support SLA</td><td>63</td><td>Quality</td></tr>
    <tr data-score="78" data-category="Growth"><td>Activation</td><td>78</td><td>Growth</td></tr>
  </tbody>
</table>

<script src="https://cdn.jsdelivr.net/gh/alison4kk/table-flow@latest/dist/tableflow.min.js"></script>
<script>
  const tf = new TableFlow('#analytics-table', { sortable: true });

  const slider = document.getElementById('min-score');

  tf.addFilterElement(slider, (row, element) => {
    const min = Number(element.value || 0);
    const score = Number(row.getAttribute('data-score') || 0);
    return score >= min;
  });

  const growthOnly = (row) => row.getAttribute('data-category') === 'Growth';
  // tf.addCustomFilter(growthOnly);
  // tf.removeCustomFilter(growthOnly);
</script>
```

## Why this is complex

1. Filtering logic is driven by external controls.
2. Business rules can be expressed in JavaScript callbacks.
3. You can layer multiple custom filters for advanced views.

## Related API

- `addFilterElement(element, filterFn)`
- `addCustomFilter(fn)`
- `removeFilterElement(element)`
- `resetFilters()`

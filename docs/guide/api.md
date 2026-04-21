# API

## Constructor

`new TableFlow(selector, options)`

- selector: CSS selector string or table element
- options: optional configuration object

## Options

- `sortable` (`boolean`): enables/disables click-to-sort behavior.
- `searchInput` (`HTMLElement`): explicit search input element.
- `categoryFilters` (`HTMLElement[]`): explicit list of select filters.
- `checkboxFilters` (`HTMLElement[]`): explicit list of checkbox filters.
- `radioFilters` (`HTMLElement[]`): explicit list of radio filters.

## Public Methods

### Search And Sorting

- `search(term)`
- `sortBy(attrOrIndex, order)`
- `resetSorting()`

### Filter State

- `resetFilters()`
- `resetAll()`

### Extensibility

- `addCategoryFilter(selector)`
- `addCustomFilter(fn)`
- `addFilterElement(element, filterFn)`
- `removeFilterElement(element)`

## Method Notes

### search(term)

Updates internal search state and reapplies all active filters.

### sortBy(attrOrIndex, order)

- `attrOrIndex` can be a numeric column index or a data attribute key.
- `order` should be `asc` or `desc`.

### addCustomFilter(fn)

Receives a callback `(row) => boolean`.

- `true` keeps row visible.
- `false` hides row.

### addFilterElement(element, filterFn)

Adds an element-driven filter callback `(row, element) => boolean` and auto-binds `input` or `change` events.

## Data Attribute Conventions

- `data-tableflow-search-to="#tableId"`
- `data-tableflow-filter-to="#tableId"`
- `data-filter-attr="fieldName"`
- `data-filter-value="expectedValue"`
- `data-sort-attr="fieldName"`
- `data-sortable="true"` on table or header
- `data-initial-sort-attr="fieldName"`
- `data-initial-sort-order="asc|desc"`

## Behavior Notes

- Sorting alternates asc, desc, then resets.
- Numeric values are sorted numerically when possible.
- Search and filters can be combined.
- Auto-init runs for `.tableflow-table` on DOM ready.

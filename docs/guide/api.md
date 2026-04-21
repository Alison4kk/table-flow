# API

## Constructor

TableFlow(selector, options)

- selector: CSS selector string or table element
- options: optional configuration object

Supported options:

- sortable: boolean
- searchInput: element
- categoryFilters: array of select elements
- checkboxFilters: array of checkbox elements
- radioFilters: array of radio elements

## Public Methods

- search(term)
- sortBy(attrOrIndex, order)
- resetSorting()
- resetFilters()
- resetAll()
- addCategoryFilter(selector)
- addCustomFilter(fn)
- addFilterElement(element, filterFn)
- removeFilterElement(element)

## Data Attribute Conventions

- data-tableflow-search-to="#tableId"
- data-tableflow-filter-to="#tableId"
- data-filter-attr="fieldName"
- data-filter-value="expectedValue"
- data-sort-attr="fieldName"

## Behavior Notes

- Sorting alternates asc, desc, then resets.
- Numeric values are sorted numerically when possible.
- Search and filters can be combined.

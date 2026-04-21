(function (factory) {
  typeof define === 'function' && define.amd ? define(factory) :
  factory();
})((function () { 'use strict';

  (function (global, factory) {
    typeof exports === 'object' ? module.exports = factory() :
    typeof define === 'function' && define.amd ? define(factory) :
    global.TableFlow = factory();
  }(typeof globalThis !== 'undefined' ? globalThis : undefined, function () {

    /**
     * TableFlow - Interactive HTML table library
     * Features: sorting, search, category/checkbox/radio filters, custom filters
     */
    function TableFlow(selector, options = {}) {
      // Get the table element
      this.tableEl = typeof selector === 'string'
        ? document.querySelector(selector)
        : selector;

      if (!this.tableEl) {
        console.error('TableFlow: Table element not found', selector);
        return null;
      }

      // Store instance on the DOM element
      this.tableEl._tableFlowInstance = this;

      // Configuration
      this.options = options;
      this.sortable = options.sortable !== undefined
        ? options.sortable
        : this.tableEl.hasAttribute('data-sortable') &&
          this.tableEl.getAttribute('data-sortable') === 'true';

      this.searchInput = options.searchInput || this._findBindingElement('[data-tableflow-search-to]', this.tableEl);
      this.categoryFilters = options.categoryFilters || this._findBindingElements('[data-tableflow-filter-to][data-filter-attr]', this.tableEl);
      this.checkboxFilters = options.checkboxFilters || [];
      this.radioFilters = options.radioFilters || [];

      // Internal state
      this.originalRows = [];
      this.currentSort = { attr: null, order: null };
      this.searchTerm = '';
      this.activeFilters = {
        search: false,
        categories: {},
        checkboxes: {},
        radios: {},
      };
      this.customFilters = [];
      this.elementFilters = new Map();

      // Initialize
      this._initializeRows();
      this._setupSorting();
      this._setupSearchInput();
      this._setupCategoryFilters();
      this._setupCheckboxFilters();
      this._setupRadioFilters();
      this._applyInitialSort();
    }

    /**
     * Find elements bound via data-tableflow-*-to attribute
     */
    TableFlow.prototype._findBindingElement = function(selector, tableEl) {
      // Look for element in the entire document
      let el = document.querySelector(selector + '[data-tableflow-search-to="' + '#' + tableEl.id + '"]');
      if (el) return el;

      // Alternative: find any element with matching selector
      const allElements = document.querySelectorAll(selector);
      for (const elem of allElements) {
        const target = elem.getAttribute('data-tableflow-search-to') ||
                       elem.getAttribute('data-tableflow-filter-to');
        if (target && this._resolveSelector(target) === tableEl) {
          return elem;
        }
      }
      return null;
    };

    TableFlow.prototype._findBindingElements = function(selector, tableEl) {
      const result = [];
      // Only SELECT elements for category filters
      const allElements = document.querySelectorAll('select' + selector);

      for (const elem of allElements) {
        const target = elem.getAttribute('data-tableflow-filter-to');
        if (target && this._resolveSelector(target) === tableEl) {
          result.push(elem);
        }
      }
      return result;
    };

    /**
     * Resolve selector string to element
     */
    TableFlow.prototype._resolveSelector = function(selector) {
      return typeof selector === 'string' ? document.querySelector(selector) : selector;
    };

    /**
     * Initialize original rows array
     */
    TableFlow.prototype._initializeRows = function() {
      const tbody = this.tableEl.querySelector('tbody');
      if (!tbody) return;

      this.originalRows = Array.from(tbody.querySelectorAll('tr'));
    };

    /**
     * Setup sorting on table headers
     */
    TableFlow.prototype._setupSorting = function() {
      if (!this.sortable) return;

      const ths = this.tableEl.querySelectorAll('thead th');
      ths.forEach((th) => {
        // Skip if explicitly disabled
        if (th.hasAttribute('data-sortable') && th.getAttribute('data-sortable') === 'false') {
          return;
        }

        th.classList.add('tableflow-sortable');
        th.style.cursor = 'pointer';

        th.addEventListener('click', () => {
          // Find the actual index of this th in the full list
          const allThs = this.tableEl.querySelectorAll('thead th');
          const colIndex = Array.from(allThs).indexOf(th);
          this._handleSortClick(colIndex);
        });
      });
    };

    /**
     * Handle header click for sorting
     */
    TableFlow.prototype._handleSortClick = function(colIndex) {
      const th = this.tableEl.querySelectorAll('thead th')[colIndex];
      const sortAttr = th.getAttribute('data-sort-attr') || colIndex;

      // Determine new sort order
      if (this.currentSort.attr === sortAttr || (this.currentSort.attr === colIndex && !sortAttr)) {
        // Already sorting this column
        if (this.currentSort.order === 'asc') {
          this.currentSort.order = 'desc';
        } else if (this.currentSort.order === 'desc') {
          this.resetSorting();
          return;
        } else {
          this.currentSort.order = 'asc';
        }
      } else {
        // New column
        this.currentSort.attr = sortAttr !== null ? sortAttr : colIndex;
        this.currentSort.order = 'asc';
      }

      this._applySorting();
    };

    /**
     * Apply sorting to rows
     */
    TableFlow.prototype._applySorting = function() {
      const sortAttr = this.currentSort.attr;
      const sortOrder = this.currentSort.order;

      // Get current visible rows
      const visibleRows = this._getVisibleRows();

      visibleRows.sort((rowA, rowB) => {
        let valueA, valueB;

        if (typeof sortAttr === 'number') {
          // Sort by column index
          valueA = rowA.querySelector(`td:nth-child(${sortAttr + 1})`).textContent.trim();
          valueB = rowB.querySelector(`td:nth-child(${sortAttr + 1})`).textContent.trim();
        } else {
          // Sort by data-* attribute
          valueA = rowA.getAttribute(`data-${sortAttr}`) || '';
          valueB = rowB.getAttribute(`data-${sortAttr}`) || '';
        }

        // Try numeric comparison
        const numA = parseFloat(valueA);
        const numB = parseFloat(valueB);

        if (!isNaN(numA) && !isNaN(numB)) {
          return sortOrder === 'asc' ? numA - numB : numB - numA;
        }

        // String comparison
        return sortOrder === 'asc'
          ? valueA.localeCompare(valueB)
          : valueB.localeCompare(valueA);
      });

      // Re-insert sorted rows into DOM
      const tbody = this.tableEl.querySelector('tbody');
      visibleRows.forEach(row => tbody.appendChild(row));

      // Update header classes
      this._updateSortingHeaders();
    };

    /**
     * Update sorting CSS classes on headers
     */
    TableFlow.prototype._updateSortingHeaders = function() {
      const ths = this.tableEl.querySelectorAll('thead th');

      ths.forEach(th => th.classList.remove('sort-asc', 'sort-desc'));

      if (!this.currentSort.attr && this.currentSort.order === null) {
        return;
      }

      let activeHeader;
      if (typeof this.currentSort.attr === 'number') {
        activeHeader = ths[this.currentSort.attr];
      } else {
        // Find header with matching data-sort-attr
        for (const th of ths) {
          if (th.getAttribute('data-sort-attr') === this.currentSort.attr) {
            activeHeader = th;
            break;
          }
        }
      }

      if (activeHeader) {
        activeHeader.classList.add(`sort-${this.currentSort.order}`);
      }
    };

    /**
     * Setup search input binding
     */
    TableFlow.prototype._setupSearchInput = function() {
      if (!this.searchInput) return;

      this.searchInput.addEventListener('input', (e) => {
        this.search(e.target.value);
      });
    };

    /**
     * Programmatic search
     */
    TableFlow.prototype.search = function(term) {
      this.searchTerm = term.toLowerCase();
      this.activeFilters.search = this.searchTerm.length > 0;
      this._applyAllFilters();
    };

    /**
     * Setup category (select) filters
     */
    TableFlow.prototype._setupCategoryFilters = function() {
      if (!this.categoryFilters?.length) return;

      this.categoryFilters.forEach(select => {
        select.addEventListener('change', () => {
          const filterAttr = select.getAttribute('data-filter-attr');
          const value = select.value;

          if (value === '') {
            delete this.activeFilters.categories[filterAttr];
          } else {
            this.activeFilters.categories[filterAttr] = value;
          }

          this._applyAllFilters();
        });
      });
    };

    /**
     * Setup checkbox filters
     */
    TableFlow.prototype._setupCheckboxFilters = function() {
      if (this.checkboxFilters.length === 0) {
        // Try to find them via attributes
        const checkboxes = document.querySelectorAll('input[type="checkbox"][data-tableflow-filter-to]');

        for (const checkbox of checkboxes) {
          const target = checkbox.getAttribute('data-tableflow-filter-to');
          if (target && this._resolveSelector(target) === this.tableEl) {
            this.checkboxFilters.push(checkbox);
          }
        }
      }

      this.checkboxFilters.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
          const filterAttr = checkbox.getAttribute('data-filter-attr');
          const filterValue = checkbox.getAttribute('data-filter-value');

          if (checkbox.checked) {
            if (!this.activeFilters.checkboxes[filterAttr]) {
              this.activeFilters.checkboxes[filterAttr] = [];
            }
            if (!this.activeFilters.checkboxes[filterAttr].includes(filterValue)) {
              this.activeFilters.checkboxes[filterAttr].push(filterValue);
            }
          } else {
            if (this.activeFilters.checkboxes[filterAttr]) {
              const idx = this.activeFilters.checkboxes[filterAttr].indexOf(filterValue);
              if (idx > -1) {
                this.activeFilters.checkboxes[filterAttr].splice(idx, 1);
              }
              if (this.activeFilters.checkboxes[filterAttr].length === 0) {
                delete this.activeFilters.checkboxes[filterAttr];
              }
            }
          }

          this._applyAllFilters();
        });
      });
    };

    /**
     * Setup radio filters
     */
    TableFlow.prototype._setupRadioFilters = function() {
      if (this.radioFilters.length === 0) {
        // Try to find them via attributes
        const radios = document.querySelectorAll('input[type="radio"][data-tableflow-filter-to]');

        for (const radio of radios) {
          const target = radio.getAttribute('data-tableflow-filter-to');
          if (target && this._resolveSelector(target) === this.tableEl) {
            this.radioFilters.push(radio);
          }
        }
      }

      this.radioFilters.forEach(radio => {
        radio.addEventListener('change', () => {
          const filterAttr = radio.getAttribute('data-filter-attr');
          const filterValue = radio.value;

          if (radio.checked) {
            if (filterValue === '') {
              delete this.activeFilters.radios[filterAttr];
            } else {
              this.activeFilters.radios[filterAttr] = filterValue;
            }
          } else {
            delete this.activeFilters.radios[filterAttr];
          }

          this._applyAllFilters();
        });
      });
    };

    /**
     * Apply initial sort if configured
     */
    TableFlow.prototype._applyInitialSort = function() {
      const sortAttr = this.tableEl.getAttribute('data-initial-sort-attr');
      const sortOrder = this.tableEl.getAttribute('data-initial-sort-order') || 'asc';

      if (sortAttr) {
        this.sortBy(sortAttr, sortOrder);
      }
    };

    /**
     * Public method: programmatic sorting
     */
    TableFlow.prototype.sortBy = function(attrOrIndex, order) {
      if (!this.sortable) {
        console.warn('TableFlow: Sorting is not enabled');
        return;
      }

      this.currentSort.attr = attrOrIndex;
      this.currentSort.order = order;
      this._applySorting();
    };

    /**
     * Reset sorting to original order
     */
    TableFlow.prototype.resetSorting = function() {
      this.currentSort = { attr: null, order: null };
      this._updateSortingHeaders();

      // Restore original row order
      const tbody = this.tableEl.querySelector('tbody');
      const visibleRows = this._getVisibleRows();

      // Sort visible rows back to original order
      visibleRows.sort((a, b) => {
        const indexA = this.originalRows.indexOf(a);
        const indexB = this.originalRows.indexOf(b);
        return indexA - indexB;
      });

      visibleRows.forEach(row => tbody.appendChild(row));
    };

    /**
     * Get currently visible rows (not hidden)
     */
    TableFlow.prototype._getVisibleRows = function() {
      return this.originalRows.filter(row => !row.classList.contains('tableflow-hidden'));
    };

    /**
     * Apply all active filters (search + categories + checkboxes + radios + custom + element)
     */
    TableFlow.prototype._applyAllFilters = function() {
      this.originalRows.forEach(row => {
        let shouldShow = true;

        // Check search filter
        if (this.activeFilters.search) {
          shouldShow = shouldShow && this._matchesSearch(row);
        }

        // Check category filters
        Object.entries(this.activeFilters.categories).forEach(([attr, value]) => {
          shouldShow = shouldShow && this._matchesCategory(row, attr, value);
        });

        // Check checkbox filters
        Object.entries(this.activeFilters.checkboxes).forEach(([attr, values]) => {
          shouldShow = shouldShow && this._matchesCheckbox(row, attr, values);
        });

        // Check radio filters
        Object.entries(this.activeFilters.radios).forEach(([attr, value]) => {
          shouldShow = shouldShow && this._matchesRadio(row, attr, value);
        });

        // Check custom filters
        this.customFilters.forEach(filter => {
          shouldShow = shouldShow && filter(row);
        });

        // Check element-based filters
        this.elementFilters.forEach(filter => {
          shouldShow = shouldShow && filter(row);
        });

        if (shouldShow) {
          row.classList.remove('tableflow-hidden');
        } else {
          row.classList.add('tableflow-hidden');
        }
      });
    };

    /**
     * Check if row matches search term
     */
    TableFlow.prototype._matchesSearch = function(row) {
      const cells = row.querySelectorAll('td');
      for (const cell of cells) {
        if (cell.textContent.toLowerCase().includes(this.searchTerm)) {
          return true;
        }
      }
      return false;
    };

    /**
     * Check if row matches category filter
     */
    TableFlow.prototype._matchesCategory = function(row, attr, value) {
      const rowValue = row.getAttribute(`data-${attr}`);
      return rowValue === value;
    };

    /**
     * Check if row matches checkbox filter
     */
    TableFlow.prototype._matchesCheckbox = function(row, attr, values) {
      const rowValue = row.getAttribute(`data-${attr}`);
      return values.includes(rowValue);
    };

    /**
     * Check if row matches radio filter
     */
    TableFlow.prototype._matchesRadio = function(row, attr, value) {
      const rowValue = row.getAttribute(`data-${attr}`);
      return rowValue === value;
    };

    /**
     * Reset all filters (not sorting)
     */
    TableFlow.prototype.resetFilters = function() {
      this.searchTerm = '';
      this.activeFilters = {
        search: false,
        categories: {},
        checkboxes: {},
        radios: {},
      };

      // Reset UI
      if (this.searchInput) {
        this.searchInput.value = '';
      }

      document.querySelectorAll('select[data-tableflow-filter-to][data-filter-attr]').forEach(select => {
        if (this._resolveSelector(select.getAttribute('data-tableflow-filter-to')) === this.tableEl) {
          select.value = '';
        }
      });

      document.querySelectorAll('input[type="checkbox"][data-tableflow-filter-to]').forEach(checkbox => {
        if (this._resolveSelector(checkbox.getAttribute('data-tableflow-filter-to')) === this.tableEl) {
          checkbox.checked = false;
        }
      });

      document.querySelectorAll('input[type="radio"][data-tableflow-filter-to]').forEach(radio => {
        if (this._resolveSelector(radio.getAttribute('data-tableflow-filter-to')) === this.tableEl) {
          radio.checked = false;
        }
      });

      this._applyAllFilters();
    };

    /**
     * Reset all filters and sorting
     */
    TableFlow.prototype.resetAll = function() {
      this.resetFilters();
      this.resetSorting();
    };

    /**
     * Add category filter dynamically
     */
    TableFlow.prototype.addCategoryFilter = function(selector) {
      const el = this._resolveSelector(selector);
      if (!el) return;

      if (!this.categoryFilters.includes(el)) {
        this.categoryFilters.push(el);
        this._setupCategoryFilters();
      }
    };

    /**
     * Add custom filter function
     */
    TableFlow.prototype.addCustomFilter = function(fn) {
      if (typeof fn === 'function' && !this.customFilters.includes(fn)) {
        this.customFilters.push(fn);
        this._applyAllFilters();
      }
    };

    /**
     * Add element-based filter (handles listener automatically)
     */
    TableFlow.prototype.addFilterElement = function(element, filterFn) {
      const el = this._resolveSelector(element);
      if (!el) return;

      // Store the filter with its original function
      const filterWrapper = (row) => filterFn(row, el);
      this.elementFilters.set(el, filterWrapper);

      // Add listener based on element type
      const isCheckbox = el.type === 'checkbox';
      const isRadio = el.type === 'radio';
      const eventType = (isCheckbox || isRadio) ? 'change' : 'input';

      el.addEventListener(eventType, () => {
        this._applyAllFilters();
      });

      // Initial filter application
      this._applyAllFilters();
    };

    /**
     * Remove element-based filter
     */
    TableFlow.prototype.removeFilterElement = function(element) {
      const el = this._resolveSelector(element);
      if (!el) return;

      if (this.elementFilters.has(el)) {
        this.elementFilters.delete(el);
        this._applyAllFilters();
      }
    };

    /**
     * Inject default CSS styles
     */
    function injectStyles() {
      // Check if styles already injected
      if (document.getElementById('tableflow-styles')) {
        return;
      }

      const style = document.createElement('style');
      style.id = 'tableflow-styles';
      style.textContent = `
      .tableflow-hidden {
        display: none !important;
      }

      .tableflow-sortable {
        cursor: pointer;
        user-select: none;
      }

      .tableflow-sortable:hover {
        opacity: 0.8;
      }

      .tableflow-sortable.sort-asc::after {
        content: ' ↑';
        font-weight: bold;
        color: #0066cc;
        margin-left: 4px;
      }

      .tableflow-sortable.sort-desc::after {
        content: ' ↓';
        font-weight: bold;
        color: #0066cc;
        margin-left: 4px;
      }
    `;
      document.head.appendChild(style);
    }

    /**
     * Auto-initialize tables on DOMContentLoaded
     */
    function autoInit() {
      injectStyles();
      document.querySelectorAll('.tableflow-table').forEach(table => {
        if (!table._tableFlowInstance) {
          new TableFlow(table);
        }
      });
    }

    // Auto-initialize when DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', autoInit);
    } else {
      autoInit();
    }

    return TableFlow;
  }));

}));

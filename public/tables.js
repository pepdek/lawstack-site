(function () {
  function headerLabels(table) {
    var heads = table.querySelectorAll('thead th');
    if (heads.length) {
      return Array.prototype.map.call(heads, function (th) {
        return (th.textContent || '').trim() || 'Item';
      });
    }
    var first = table.querySelector('tr');
    if (!first) return [];
    return Array.prototype.map.call(first.children, function (cell, index) {
      return (cell.textContent || '').trim() || 'Column ' + (index + 1);
    });
  }

  function wrapTable(table) {
    if (table.closest('.table-wrap')) return table.closest('.table-wrap');
    var wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
    return wrap;
  }

  function enhance(table) {
    var wrap = wrapTable(table);
    var labels = headerLabels(table);
    table.querySelectorAll('tbody tr').forEach(function (row) {
      Array.prototype.forEach.call(row.children, function (cell, index) {
        if (!cell.getAttribute('data-label') && labels[index]) {
          cell.setAttribute('data-label', labels[index]);
        }
      });
    });
    table.classList.add('is-stacked');

    var hint = wrap.previousElementSibling;
    if (!hint || !hint.classList.contains('table-hint')) {
      hint = document.createElement('p');
      hint.className = 'table-hint';
      hint.textContent = 'On a small screen each row is stacked so every column stays readable.';
      wrap.parentNode.insertBefore(hint, wrap);
    }

    function markScroll() {
      var stacked = window.matchMedia('(max-width: 719px)').matches;
      wrap.classList.toggle('is-scrollable', !stacked && wrap.scrollWidth > wrap.clientWidth + 1);
    }
    markScroll();
    window.addEventListener('resize', markScroll);
  }

  document.querySelectorAll('table').forEach(function (table) {
    if (table.closest('.template-sheet')) return;
    enhance(table);
  });
})();

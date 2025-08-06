// js/script.js

// wait until the DOM is fully parsed
document.addEventListener('DOMContentLoaded', function() {
  const select = document.getElementById('statusFilter');
  const rows   = document.querySelectorAll('#bondTable tbody tr');

  // whenever the dropdown changes…
  select.addEventListener('change', function() {
    const val = this.value;

    rows.forEach(row => {
      // grab the text of the 5th <td> in this row
      const status = row.querySelector('td:nth-child(5)').textContent.trim();

      // show-all or match → display, else hide
      if (val === 'all' || status === val) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
  });
});

/*
 * IMM_SYSCAL220 (Senboku daily input)
 * 1. Move each warehouse textarea (io_detail_n) into the same cell as its
 *    early-shift select (io_time_n), so that the warehouse label covers both.
 *    WP generates io_detail_n (labelAvailable=FALSE) as a separate colspan=2 row.
 * 2. Arrange the 4 blocks as 2x2:
 *      Fuei2 (time_0)    | Senboku2 (time_2)
 *      Senboku1 (time_1) | Shared note
 * 3. Size the textareas so that one line holds WRAP_CHARS full-width chars,
 *    the same as the display screen (week_senboku_sch.css .cell-detail).
 */
(function () {
  // Must match "width: 12em" of .cell-detail in week_senboku_sch.css
  var WRAP_CHARS = 12;
  var TEXTAREA_IDS = ['sidio_detail_0', 'sidio_detail_1', 'sidio_detail_2', 'sidio_shared_note'];

  function byId(id) { return document.getElementById(id); }
  function closest(el, tag) {
    while (el && el.tagName !== tag) { el = el.parentNode; }
    return el;
  }

  function mergeDetailIntoTimeCell() {
    for (var n = 0; n <= 2; n++) {
      var timeField = byId('sidio_time_' + n + '_field');
      var detailItem = byId('_io_detail_' + n + '_str_item');
      if (!timeField || !detailItem) { continue; }
      var dstTd = closest(timeField, 'TD');
      var srcTr = closest(detailItem, 'TR');
      if (!dstTd || !srcTr || dstTd.contains(detailItem)) { continue; }
      dstTd.appendChild(detailItem);
      if (srcTr.parentNode) { srcTr.parentNode.removeChild(srcTr); }
    }
  }

  // Move all cells of srcTr to the end of dstTr, then remove srcTr
  function appendRow(dstTr, srcTr) {
    if (!dstTr || !srcTr || dstTr === srcTr) { return; }
    var first = true;
    while (srcTr.firstElementChild) {
      var cell = srcTr.firstElementChild;
      if (first) { cell.className += ' senboku-right-label'; first = false; }
      dstTr.appendChild(cell);
    }
    if (srcTr.parentNode) { srcTr.parentNode.removeChild(srcTr); }
  }

  function arrange2x2() {
    var row0 = closest(byId('sidio_time_0_field'), 'TR');
    var row1 = closest(byId('sidio_time_1_field'), 'TR');
    var row2 = closest(byId('sidio_time_2_field'), 'TR');
    var noteRow = closest(byId('sidio_shared_note_field'), 'TR');
    if (!row0 || !row1 || !row2 || !noteRow) { return; }
    appendRow(row0, row2);
    appendRow(row1, noteRow);

    var table = closest(row0, 'TABLE');
    // date field and full-width rows (buttons, hidden items) span all 4 columns
    var dateTd = closest(byId('sidio_proc_dt_field'), 'TD');
    if (dateTd) { dateTd.colSpan = 3; }
    if (table) {
      var tds = table.getElementsByTagName('TD');
      for (var i = 0; i < tds.length; i++) {
        if (tds[i].colSpan === 2 && closest(tds[i], 'TABLE') === table) { tds[i].colSpan = 4; }
      }
    }
  }

  // Shared note has no select above it: shift it down to line up with detail_2
  function alignNote() {
    var ref = byId('_io_detail_2_str_item');
    var note = byId('_io_shared_note_str_item');
    if (!ref || !note) { return; }
    var refTd = closest(ref, 'TD');
    var noteTd = closest(note, 'TD');
    if (!refTd || !noteTd) { return; }
    note.style.marginTop = '0px';
    var diff = (ref.getBoundingClientRect().top - refTd.getBoundingClientRect().top) -
               (note.getBoundingClientRect().top - noteTd.getBoundingClientRect().top);
    if (diff > 0) { note.style.marginTop = diff + 'px'; }
  }

  // Make the text area (clientWidth - padding) exactly WRAP_CHARS em (+1px margin)
  function sizeTextareas() {
    for (var i = 0; i < TEXTAREA_IDS.length; i++) {
      var ta = byId(TEXTAREA_IDS[i]);
      if (!ta || !ta.offsetWidth) { continue; }
      var cs = window.getComputedStyle(ta);
      var target = WRAP_CHARS * parseFloat(cs.fontSize) + 1;
      var padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      var borderX = parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth);
      var content = ta.clientWidth - padX;
      // declared CSS width (computed "width" excludes the scrollbar, so use offsetWidth)
      var declared = (cs.boxSizing === 'border-box') ? ta.offsetWidth : ta.offsetWidth - borderX - padX;
      ta.style.width = (declared + (target - content)) + 'px';
    }
  }

  function relayout() {
    mergeDetailIntoTimeCell();
    arrange2x2();
    sizeTextareas();
    alignNote();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', relayout);
  } else {
    relayout();
  }
})();

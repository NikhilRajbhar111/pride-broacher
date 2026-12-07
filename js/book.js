/* Final Brochure — page setup, sizing and basic controls */

var TOTAL_PAGES = 13;

function buildPages(flipbook) {

	var html = '';

	for (var i = 1; i <= TOTAL_PAGES; i++) {
		var n = (i < 10 ? '0' : '') + i;
		html += '<div class="page" style="background-image:url(pages/page-' + n + '.jpg)"></div>';
	}

	flipbook.html(html);
}

/* A4 portrait pages: height = width * 1.414 */
function fitBook() {

	var availW = $(window).width() - 32;
	var availH = $(window).height() - 76 - 28;
	var pageW = Math.min(360, Math.floor(availW / 2), Math.floor(availH / 1.414));

	pageW = Math.max(140, pageW);
	var pageH = Math.round(pageW * 1.414);
	var bookW = pageW * 2;

	var style = $('#book-size');
	if (!style.length) {
		style = $('<style id="book-size"></style>').appendTo('head');
	}
	style.text(
		'.flipbook-viewport .flipbook{width:' + bookW + 'px;height:' + pageH +
		'px;left:' + Math.round(-bookW / 2) + 'px;top:' + Math.round(-pageH / 2) + 'px;}' +
		'.flipbook-viewport .page{width:' + pageW + 'px;height:' + pageH + 'px;}'
	);

	return { bookW: bookW, bookH: pageH };
}

function setupControls(flipbook) {

	$('#prevBtn').click(function () { flipbook.turn('previous'); });
	$('#nextBtn').click(function () { flipbook.turn('next'); });

	$(window).resize(function () {
		var s = fitBook();
		flipbook.turn('size', s.bookW, s.bookH);
	});

	updateControls(flipbook);
}

function updateControls(flipbook) {

	var page = flipbook.turn('page');
	var pages = flipbook.turn('pages');

	$('#pageLabel').text('Page ' + page + ' of ' + pages);
	$('#prevBtn').attr('disabled', page <= 1);
	$('#nextBtn').attr('disabled', page >= pages);
}

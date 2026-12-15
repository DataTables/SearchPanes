/*! SearchPanes Bootstrap 6 styling for DataTables
 * Copyright (c) SpryMedia Ltd - https://datatables.net/license/plus
 */

import DataTable, { util } from 'datatables.net';

util.object.assignDeep(DataTable.SearchPane.classes, {
	buttonGroup: 'btn-group',
	disabledButton: 'disabled',
	narrow: 'col',
	pane: {
		container: 'table'
	},
	paneButton: 'theme-secondary btn-outline',
	pill: 'badge rounded-pill bg-secondary',
	search: 'form-control search',
	table: 'table table-sm table-borderless',
	topRow: 'dtsp-topRow'
});

util.object.assignDeep(DataTable.SearchPanes.classes, {
	clearAll: 'dtsp-clearAll theme-secondary btn-outline',
	collapseAll: 'dtsp-collapseAll theme-secondary btn-outline',
	collapseGroup: 'btn-group',
	container: 'dtsp-searchPanes',
	disabledButton: 'disabled',
	panes: 'dtsp-panes dtsp-panesContainer',
	search: DataTable.SearchPane.classes.search,
	showAll: 'dtsp-showAll theme-secondary btn-outline',
	title: 'dtsp-title',
	titleRow: 'dtsp-titleRow md:d-flex justify-content-between'
});

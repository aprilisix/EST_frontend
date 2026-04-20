$(document).ready(function () {
    $('form#add_form').find('[name="status"]').select2({
        dropdownParent: $('#addEmbargoCity .modal-content')
    });
    $('form#edit_form').find('[name="status"]').select2({
        dropdownParent: $('#editEmbargoCity .modal-content')
    });
});

var startDate = null;
var endDate = null;
var sratrDateEdit = null;
var endDateEdit = null;

$(document).ready(function () {
    sratrDate = flatpickr("#startDate", {
        enableTime: false,
		disableMobile: true,
        dateFormat: "d/m/Y",
        onChange: function (selectedDates, dateStr) {
            var minDate = dateStr || null;
            endDate.set('minDate', minDate);
        }
    });

    endDate = flatpickr("#endDate", {
        enableTime: false,
        dateFormat: "d/m/Y"
    });

    sratrDateEdit = flatpickr("#startDateEdit", {
        enableTime: false,
        dateFormat: "d/m/Y",
        onChange: function (selectedDates, dateStr) {
            var minDate = dateStr || null;
            endDateEdit.set('minDate', minDate);
        }
    });

    endDateEdit = flatpickr("#endDateEdit", {
        enableTime: false,
        dateFormat: "d/m/Y"
    });
});

function add() {
    $('form#add_form').find('#startDate').val('');
    $('form#add_form').find('#endDate').val('');
    
    $('form#add_form [name="ticketTypes"] option').prop('selected', false);
    $('form#add_form [name="divTicketType"] .multiselect-dropdown-list :checkbox').prop('checked', false);
    $('form#add_form').find('[name="recurring"]').prop('checked', false);
    
    $('form#add_form').find('[name="cityCodes"]').multiSelect('deselect_all');
    $('form#add_form').find('[name="cityCodes"]').multiSelect('refresh');
    
    $('form#add_form').find('[name="status"] option:first').prop('selected', true);
    $('form#add_form').find('[name="status"]').trigger('change.select2');
}

function edit(startDate, endDate, ticketTypes, recurring, cityCodes, status, createdDatetime, createdBy, changedDatetime, changedBy, txId) {
    if (txId) {
        $('form#edit_form').find('#startDateEdit').val(startDate);
        $('form#edit_form').find('#endDateEdit').val(endDate);
        
        sratrDateEdit.setDate(startDate, true);
        endDateEdit.set('minDate', endDate);
        endDateEdit.setDate(endDate, true);

        $('form#edit_form [name="ticketTypes"] option').prop('selected', false);
        $('form#edit_form [name="divTicketType"] .multiselect-dropdown-list :checkbox').prop('checked', false);
        
        $.each(ticketTypes.split(','), function (i, e) {
						console.log(e);
            const selectOption = $('form#edit_form [name="ticketTypes"] option[value="' + e + '"]');
            if (selectOption.length) {
                selectOption.prop('selected', true);
								console.log(selectOption.text());
								
								$('form#edit_form [name="divTicketType"] .multiselect-dropdown-list')
								  .find('label')
								  .filter(function () {
								    return $(this).text().trim() === selectOption.text();
								  })
								  .prev().prop('checked', true);
            }
        });

        $('form#edit_form').find('[name="recurring"]').prop('checked', recurring == 'Y' ? true : false);
        
        $('form#edit_form').find('[name="cityCodes"]').multiSelect('deselect_all');
        $('form#edit_form').find('[name="cityCodes"]').multiSelect('select', cityCodes.split(','));
        $('form#edit_form').find('[name="cityCodes"]').multiSelect('refresh');
        
        $('form#edit_form').find('[name="status"] option:first').prop('selected', true);
        $('form#edit_form').find('[name="status"]').val(status).trigger('change.select2');
        $('form#edit_form').find('[name="createdDatetime"]').text(createdDatetime);
        $('form#edit_form').find('[name="createdBy"]').text(createdBy);
        $('form#edit_form').find('[name="changedDatetime"]').text(changedDatetime);
        $('form#edit_form').find('[name="changedBy"]').text(changedBy);
        $('form#edit_form').find('[name="txId"]').val(txId);
    }
}

function del() {
    $('form#del_form').find('[name="txId"]').val($('form#edit_form').find('[name="txId"]').val());
}

function detail(startDate, endDate, ticketTypes, cityCodes) {
    $('#detailEmbargoCity').find('[name="startDate"]').text(startDate);
    $('#detailEmbargoCity').find('[name="endDate"]').text(endDate);
    
    $('#detailEmbargoCity').find('[name="ticketTypes"]').text("");
    if (!ticketTypes || ticketTypes.trim() === "" || ticketTypes.trim() === "null") {
        $('#detailEmbargoCity').find('[name="ticketTypes"]').text("");
    } else {
        $.each(ticketTypes.split(','), function (i, e) {
            const selectOption = $('form#add_form [name="ticketTypes"] option[value="' + e + '"]');
            if (selectOption.length) {
                $('#detailEmbargoCity').find('[name="ticketTypes"]').append('<div>' + selectOption.text() + '</div>');
            }
        });
    }
    
    $('#detailEmbargoCity').find('[name="cityCodes"]').text("");
    $.each(cityCodes.split(','), function (i, e) {
        const selectOption = $('form#add_form [name="cityCodes"] option[value="' + e + '"]');
        if (selectOption.length) {
            $('#detailEmbargoCity').find('[name="cityCodes"]').append('<div class="item"><li>' + selectOption.text() + '</li></div>');
        }
    });
}


function changePage(perPage, currentPage) {
    document.getElementById('perPage').value = perPage;
    document.getElementById('currentPage').value = currentPage;
    document.getElementById('search_form').submit();
}

function form_validate_add() {
    var is_valid = true;
    var startDate = $('form#add_form').find('#startDate').val();

    if ('' === startDate) {
        is_valid = false;
        common_Noti('warning', 'Please enter the required field');
    }

    if (is_valid) {
        document.getElementById('add_form').submit();
    }
}

function form_validate_edit() {
    var is_valid = true;
    var startDateEdit = $('form#edit_form').find('#startDateEdit').val();

    if ('' === startDateEdit) {
        is_valid = false;
        common_Noti('warning', 'Please enter the required field');
    }

    if (is_valid) {
        document.getElementById('edit_form').submit();
    }
}

var startDate = null;
var endDate = null;
var sratrDateEdit = null;
var endDateEdit = null;

$(document).ready(function() {
    sratrDate = flatpickr("#startdate_new", {
        enableTime: false,
        dateFormat: "d/m/Y",
        onChange: function(selectedDates, dateStr) {
            var minDate = dateStr || null;
            endDate.set('minDate', minDate);
        }
    });
    
    endDate = flatpickr("#enddate_new", {
        enableTime: false,
        dateFormat: "d/m/Y"
    });
    
    sratrDateEdit = flatpickr("#startdate_edit", {
        enableTime: false,
        dateFormat: "d/m/Y",
        onChange: function(selectedDates, dateStr) {
            var minDate = dateStr || null;
            endDateEdit.set('minDate', minDate);
        }
    });
    
    endDateEdit = flatpickr("#enddate_edit", {
        enableTime: false,
        dateFormat: "d/m/Y"
    });
});

function edit(txid, from, to, start_date, end_date, status, created_date, created_by, mod_date, mod_by) {
    $('form#edit_form').find('#txid_edit').val(txid);
    $('form#edit_form').find('#from_edit').val(from);
    $('form#edit_form').find('#from_label_edit').text(from);
    $('form#edit_form').find('#to_edit').val(to);
    $('form#edit_form').find('#to_label_edit').text(to);
    $('form#edit_form').find('#startdate_edit').val(start_date);
    $('form#edit_form').find('#enddate_edit').val(end_date);

   
    $('form#edit_form').find('#status_edit').val(status).trigger('change.select2');
    $('form#edit_form').find('#created_date_edit').text(created_date);
    $('form#edit_form').find('#created_by_edit').text(created_by);
    $('form#edit_form').find('#mod_date_edit').text(mod_date);
    $('form#edit_form').find('#mod_by_edit').text(mod_by);
    
    sratrDateEdit.setDate(start_date, true);
    endDateEdit.set('minDate', start_date);
    endDateEdit.setDate(end_date, true);

}

function del() {
    var txid = $('form#edit_form').find('#txid_edit').val();
    var from = $('form#edit_form').find('#from_edit').val();
    var to = $('form#edit_form').find('#to_edit').val();

    // Set
    $('form#del_form').find('#txid_del').val(txid);
    $('form#del_form').find('#label_del').text(from + '-' + to);
}

$('#from_new').bind('keypress', function(e) {
    return common_Validate(e, 'STRING_ONLY');
});

$('#to_new').bind('keypress', function(e) {
    return common_Validate(e, 'STRING_ONLY');
});

function validate_from(e) {
    e.value = common_ConvertStringUppercase(e.value);
}

function validate_to(e) {
    e.value = common_ConvertStringUppercase(e.value);
}

function changePage(perPage, currentPage) {
    document.getElementById('perPage').value = perPage;
    document.getElementById('currentPage').value = currentPage;
    document.getElementById('search_form').submit();
}

function form_validate() {
    var is_valid = true;
    var from_new = $('form#add_form').find('#from_new').val();
    var to_new = $('form#add_form').find('#to_new').val();
    var startdate_new = $('form#add_form').find('#startdate_new').val();
    var status_new = $('form#add_form').find('#status_new').val();
		
    if ('' === from_new || '' === to_new || '' === startdate_new || '' === status_new || null === status_new) {
        is_valid = false;
        common_Noti('warning', 'Please enter the required field');
    }

    if (is_valid) {
        document.getElementById('add_form').submit();
    }
}

function form_validate_edit() {
    var is_valid = true;
    var from_edit = $('form#edit_form').find('#from_edit').val();
    var to_edit = $('form#edit_form').find('#to_edit').val();
    var startdate_edit = $('form#edit_form').find('#startdate_edit').val();
    var status_edit = $('form#edit_form').find('#status_edit').val();

    if ('' === from_edit || '' === to_edit || '' === startdate_edit || '' === status_edit || null === status_edit) {
        is_valid = false;
        common_Noti('warning', 'Please enter the required field');
    }

    if (is_valid) {
        document.getElementById('edit_form').submit();
    }
}

function handleSubmit(formAction,formId,from_new,to_new) {
	const from=document.getElementById(from_new).value;
	const to=document.getElementById(to_new).value;
	$.ajax({
		url: formAction,
		type: 'POST',
		data: { from: from,to:to, action: 'is_exists' },
		success: function(response) {
			console.log('response', response)
			if(response?.isExist){
				common_Noti("error", "This code already exists");
			}else {
				form_validate()
			}
			
		},
		error: function(xhr, status, error) {
			console.error("Error: " + error);
		}
	});
}
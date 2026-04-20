var publishDate = null;
var endDate = null;

$(document).ready(function() {
    publishDate = flatpickr("#publishTimestamp", {
        enableTime: true,
        dateFormat: "d/m/Y H:i",
		disableMobile: true,
        onChange: function(selectedDates, dateStr) {
            var minDate = dateStr || null;
            endDate.set('minDate', minDate);
        }
    });

    endDate = flatpickr("#closedTimestamp", {
        enableTime: true,
        dateFormat: "d/m/Y H:i",
		disableMobile: true,
    });
	pageload(txid, publishedSystem, activeStatus, contentSubject, contentDetail, publishTimestamp, closedTimestamp)
});

function pageload(txid, published_system, active_status, contentSubject, contentDetail, publishTimestamp, closedTimestamp) {
console.log('publishTimestamp : ' + publishTimestamp);
console.log('closedTimestamp : ' + closedTimestamp);
    if (txid !== 'null') {
        $('form#manage_form').find('#txid').val(txid);
        $('form#manage_form').find('#published_system').val('ALL').trigger('change.select2');
        $('form#manage_form').find('#activeStatus').val('Y').trigger('change.select2');
        $('form#manage_form').find('#contentSubject').val(contentSubject);
        $('form#manage_form').find('#contentDetail').val(contentDetail);
        $('form#manage_form').find('#publishTimestamp').val(publishTimestamp);
        $('form#manage_form').find('#closedTimestamp').val(closedTimestamp);

        publishDate.setDate(publishTimestamp, true);
        endDate.set('minDate', publishTimestamp);
        endDate.setDate(closedTimestamp, true);
    }
}

function preview(subject_preview, desc_preview) {
    $('form#preview_form').find('#subject_preview').text(subject_preview.replace("\"", "\"").replace("'", "\\'"));
    $('form#preview_form').find('#desc_preview').text(desc_preview.replace("\"", "\"").replace("'", "\\'"));
}

function del(txid, subject) {
    $('form#del_form').find('#txid_del').val(txid);
    $('form#del_form').find('#label_del').text(subject);
}

function changePage(perPage, currentPage) {
	onLoading()
    document.getElementById('perPage').value = perPage;
    document.getElementById('currentPage').value = currentPage;
    document.getElementById('change-page-form').submit();
}

function form_validate(){
	
	var is_valid = true;
	var publishTimestamp = $('form#manage_form').find('#publishTimestamp').val();
	var contentSubject = $('form#manage_form').find('#contentSubject').val();
	var contentDetail = $('form#manage_form').find('#contentDetail').val();
	
	if('' === publishTimestamp || '' === contentSubject || '' === contentDetail){
		is_valid = false;
		common_Noti('warning','Please enter required fields');
	}
	
	if(is_valid){
		onLoading()
		document.getElementById('manage_form').submit();
	}
	
}

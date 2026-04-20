var publishDate = null;
var endDate = null;

$(document).ready(function() {
    publishDate = flatpickr("#publishTimestamp", {
        enableTime: false,
        dateFormat: "d/m/Y",
		disableMobile: true,
        onChange: function(selectedDates, dateStr) {
            var minDate = dateStr || null;
            endDate.set('minDate', minDate);
        }
    });

    endDate = flatpickr("#closedTimestamp", {
        enableTime: false,
		disableMobile: true,
        dateFormat: "d/m/Y"
    });
	pageload(txid, contentSubject, publishTimestamp, closedTimestamp, activeStatus, isNew, isPin)
});

function pageload(txid, contentSubject, publishTimestamp, closedTimestamp, active_status, is_new, is_pin) {
    if ('null' !== txid) {
        $('form#manage_form').find('#txid').val(txid);
        $('form#manage_form').find('#contentSubject').val(contentSubject);
        $('form#manage_form').find('#publishTimestamp').val(publishTimestamp);
        $('form#manage_form').find('#closedTimestamp').val(closedTimestamp);

        publishDate.setDate(publishTimestamp, true);
        endDate.set('minDate', publishTimestamp);
        endDate.setDate(closedTimestamp, true);

        $('form#manage_form').find('#activeStatus').val(active_status).trigger('change.select2');

        if (is_new === 'Y') {
            $('form#manage_form').find('#is_new').prop('checked', 'checked');
        } else {
            $('form#manage_form').find('#is_new').removeAttr('checked');
        }

        if (is_pin === 'Y') {
            $('form#manage_form').find('#is_pin').prop('checked', 'checked');
        } else {
            $('form#manage_form').find('#is_pin').removeAttr('checked');
        }
    }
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

function form_validate() {
    var is_valid = true;
    var publishTimestamp = $('form#manage_form').find('#publishTimestamp').val();
    var contentSubject = $('form#manage_form').find('#contentSubject').val();

    if ('' === publishTimestamp || '' === contentSubject) {
        is_valid = false;
        common_Noti('warning', 'Please enter the required field');
    }

    if (is_valid) {
		onLoading()
        document.getElementById('manage_form').submit();
    }
}
document.getElementById("file1").addEventListener("change", function() {
    const file = this.files[0];
    if (file && file.size > 60 * 1024 * 1024) {
        //alert("ไฟล์ต้องไม่เกิน 20MB");
		common_Noti("error", "ไฟล์ต้องไม่เกิน 60MB");
        this.value = "";
    }
});

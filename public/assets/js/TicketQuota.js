var startDate = null;
var endDate = null;
var startDateEdit = null;
var endDateEdit = null;

$(document).ready(function() {
    startDate = flatpickr("#startDate", {
        enableTime: false,
        dateFormat: "d/m/Y",
        onChange: function(selectedDates, dateStr) {
            var minDate = dateStr || null;
            endDate.set('minDate', minDate);
        }
    });

    endDate = flatpickr("#endDate", {
        enableTime: false,
        dateFormat: "d/m/Y"
    });

    startDateEdit = flatpickr("#edit-startDate", {
        enableTime: false,
        dateFormat: "d/m/Y",
        onChange: function(selectedDates, dateStr) {
            var minDate = dateStr || null;
            endDateEdit.set('minDate', minDate);
        }
    });

    endDateEdit = flatpickr("#edit-endDate", {
        enableTime: false,
        dateFormat: "d/m/Y"
    });
});
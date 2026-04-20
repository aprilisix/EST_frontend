//$(document).ready(function() {
//    if (thaiTouchData.length > 0) {
//        $('#level').text(isValid(thaiTouchData[0].level));
//        $('#director').text(isValid(thaiTouchData[0].director));
//        $('#position').text(isValid(thaiTouchData[0].position));
//        $('#status').text(isValid(thaiTouchData[0].status));
//        $('#maritalStatus').text(isValid(thaiTouchData[0].maritalStatus));
//        $('#employeeGroup').text(isValid(thaiTouchData[0].employeeGroup));
//        $('#subGroup').text(isValid(thaiTouchData[0].subGroup));
//        $('#doe').text(isValid(thaiTouchData[0].doe));
//        $('#probationDate').text(isValid(thaiTouchData[0].probationDate));
//        $('#yearOfEmployee').text(isValid(thaiTouchData[0].yearOfEmployee));
//        $('#soe').text(isValid(thaiTouchData[0].soe));
//        $('#dob').text(isValid(thaiTouchData[0].dob));
//        $('#age').text(isValid(thaiTouchData[0].age));
//        $('#yos').text(isValid(thaiTouchData[0].yos));
//        $('#dmi').text(isValid(thaiTouchData[0].dmi));
//        $('#dot').text(isValid(thaiTouchData[0].dot));
//        $('#terminatedCode').text(isValid(thaiTouchData[0].terminatedCode));
//        $('#idNumber').text(isValid(thaiTouchData[0].idNumber));
//        $('#dod').text(isValid(thaiTouchData[0].dod));
//        $('#prevTgId').text(isValid(thaiTouchData[0].prevTgId));
//    } 
//    else if (staffFamilyData.length > 0) {
//        $('#level').text(isValid(staffFamilyData[0].level));
//        $('#director').text(isValid(staffFamilyData[0].director));
//        $('#position').text(isValid(staffFamilyData[0].position));
//        $('#status').text(isValid(staffFamilyData[0].status));
//        $('#maritalStatus').text(isValid(staffFamilyData[0].maritalStatus));
//        $('#employeeGroup').text(isValid(staffFamilyData[0].employeeGroup));
//        $('#subGroup').text(isValid(staffFamilyData[0].subGroup));
//        $('#doe').text(isValid(staffFamilyData[0].doe));
//        $('#probationDate').text(isValid(staffFamilyData[0].probationDate));
//        $('#yearOfEmployee').text(isValid(staffFamilyData[0].yearOfEmployee));
//        $('#soe').text(isValid(staffFamilyData[0].soe));
//        $('#dob').text(isValid(staffFamilyData[0].dob));
//        $('#age').text(isValid(staffFamilyData[0].age));
//        $('#yos').text(isValid(staffFamilyData[0].yos));
//        $('#dmi').text(isValid(staffFamilyData[0].dmi));
//        $('#dot').text(isValid(staffFamilyData[0].dot));
//        $('#terminatedCode').text(isValid(staffFamilyData[0].terminatedCode));
//        $('#idNumber').text(isValid(staffFamilyData[0].idNumber));
//        $('#dod').text(isValid(staffFamilyData[0].dod));
//        $('#prevTgId').text(isValid(staffFamilyData[0].prevTgId));
//    }
//});
$(document).ready(function() {
	var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
	var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
	    return new bootstrap.Tooltip(tooltipTriggerEl)
	})
});
function isValid(value) {
    return value === null || value === "null" ? "-" : value;
}
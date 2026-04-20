$(document).ready(function () {
      // ทำให้ Select2 ใช้งานได้กับ Modal
      $('#editConfigAirportModal').on('shown.bs.modal', function () {
          $('.select-2').select2({
              dropdownParent: $('#editConfigAirportModal'), // กำหนดให้ dropdown แสดงใน modal
          });
      });
  });
  $('#addConfigAirportModal').on('shown.bs.modal', function () {
      $('.select-2').select2({
          dropdownParent: $('#addConfigAirportModal')
      });
  });

function editAirport(txid, code, desc, CityCode, TgStation, PartZone, Region, ZoneCode, Hardship, created_date, created_by, mod_date, mod_by){
	$('form#edit_form').find('#txid_edit').val(txid);
	$('form#edit_form').find('#code_label_edit').text(code);
	$('form#edit_form').find('#code_edit').val(code);
	$('form#edit_form').find('#desc_edit').val(desc);
	
	console.log('CityCode :',CityCode)
	console.log('PartZone :',PartZone)
	if(!CityCode){
		CityCode=null
	}
	
	
	
	$('form#edit_form').find('#citycode_edit').val(CityCode).trigger('change.select2');
	$('form#edit_form').find('#tgstation_edit').val(TgStation).trigger('change.select2');
	$('form#edit_form').find('#partzone_edit').val(PartZone).trigger('change.select2');
	$('form#edit_form').find('#region_edit').val(Region).trigger('change.select2');
	$('form#edit_form').find('#zonecode_edit').val(ZoneCode).trigger('change.select2');
	$('form#edit_form').find('#hardship_edit').val(Hardship).trigger('change.select2');
	
	$('form#edit_form').find('#created_date_edit').text(created_date);
	$('form#edit_form').find('#created_by_edit').text(created_by);
	$('form#edit_form').find('#mod_date_edit').text(mod_date && mod_date!='null'?mod_date:"");
	$('form#edit_form').find('#mod_by_edit').text(mod_by?mod_by:"");
	
	
// Find text in select2
/*
let long_name = 'AARHUS';
let $element = $('form#edit_form').find('#CityCode')
let val = $element.find("option:contains('"+long_name+"')").val()
$element.val(val).trigger('change.select2');
*/

}

function del(){
	var txid = $('form#edit_form').find('#txid_edit').val();
	var code = $('form#edit_form').find('#code_edit').val();
	
	// Set
	$('form#del_form').find('#txid_del').val(txid);
	$('form#del_form').find('#label_del').text(code);
}

$('#code_new').bind('keypress', function(e) {
	return common_Validate(e, 'STRING_ONLY');
});

function validate_code(e){
	e.value = common_ConvertStringUppercase(e.value);
}
function changePage(perPage,currentPage){
	onLoading()
	document.getElementById('perPage').value =perPage;
	document.getElementById('currentPage').value =currentPage;
	document.getElementById('search_form').submit();
}


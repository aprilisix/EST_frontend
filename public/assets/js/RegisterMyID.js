function default_value(status){
	if(status==="N"){
		document.getElementById('register_n').checked = true;
		document.getElementById('btn_finish').disabled=false;
	}
	

}
function enableFinishButton(){
	document.getElementById('btn_finish').disabled=false;
}
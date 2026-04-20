function handleSubmit(){
	const approveDate= document.getElementById("approveDate").value;
	
	if(!approveDate){
		common_Noti("error", "Please enter Approve Date");
	}else{
		onLoading();
		document.getElementById('approve_form').submit();
	}

}
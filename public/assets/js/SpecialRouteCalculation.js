function changePage(perPage, currentPage) {
    document.getElementById('perPage').value = perPage;
    document.getElementById('currentPage').value = currentPage;
    document.getElementById('search_form').submit();
}

function handleAdd() {
    document.getElementById("div_created_date").style.display = "none";
    document.getElementById("div_created_by").style.display = "none";
    document.getElementById("div_changed_date").style.display = "none";
    document.getElementById("div_changed_by").style.display = "none";

    document.getElementById("title-modal").innerText = "Add Special Route Calculation";
    document.getElementById("action").value = "add";
    document.getElementById("form-button-del").style.display = "none";

    default_value("", "", "0.0");
}

function handleEdit(txid, route, rights, CreatedDate, CreatedBy, ModDate, ModBy) {
    document.getElementById("created_date").innerText = CreatedDate;
    document.getElementById("created_by").innerText = CreatedBy;
    document.getElementById("mod_date").innerText = ModDate && ModDate !== 'null' ? ModDate : '';
    document.getElementById("mod_by").innerText = ModBy && ModBy !== 'null' ? ModBy : '';

    document.getElementById("div_created_date").style.display = "block";
    document.getElementById("div_created_by").style.display = "block";
    document.getElementById("div_changed_date").style.display = "block";
    document.getElementById("div_changed_by").style.display = "block";

    document.getElementById("action").value = "edit";
    document.getElementById("title-modal").innerText = "Edit Special Route Calculation";
    document.getElementById("form-button-del").style.display = "inline";

    default_value(txid, route, rights);
}

function default_value(txid, route, rights) {
    document.getElementById("form-input-route").value = route;
    document.getElementById("form-input-rights").value = rights;
    document.getElementById("txid_edit").value = txid;
}

function del() {
    document.getElementById("txid_del").value = document.getElementById("txid_edit").value;
    const route = document.getElementById("form-input-route").value;
    const rights = document.getElementById("form-input-rights").value;
    document.getElementById("text-delete").innerText = "Route : " + route + " Rights : " + rights;
}

function handleSubmit(formAction) {
	
    const code = document.getElementById('form-input-route').value;
		const rights = document.getElementById('form-input-rights').value;
		
		if(code === '' || rights === ''){
				
				common_Noti('warning', 'Please enter require field');
				
		}else{
			
			const action = document.getElementById("action").value;
			    const txid = document.getElementById("txid_edit").value;

			    $.ajax({
			        url: formAction,
			        type: 'POST',
			        data: { code: code, action: 'is_exists', txid: txid },
			        success: function(response) {
			            console.log('response', response);
			            if (response?.isExist) {
			                common_Noti("error", "This code already exists");
			            } else {
							const button=document.getElementById("form-input-rights");
							if(checkDecimalInput(button)){
								document.getElementById('special-route-calculation-form').submit();
							}else {
								 common_Noti("error", "Number is not Decimal");
							}
			               
			            }
			        },
			        error: function(xhr, status, error) {
			            console.error("Error: " + error);
			        }
			    });
				
		}
		
    
}
$('#form-input-rights').bind('keypress', function(e) {
    return common_Validate(e, 'NUMBER_DECIMAL');
});

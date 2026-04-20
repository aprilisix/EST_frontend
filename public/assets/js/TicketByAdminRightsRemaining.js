document.getElementById('confirmButtonR1100').addEventListener('click', function() {
	onLoading()
    document.getElementById('R1100Form').submit();
  });
  document.getElementById('confirmButtonR2100').addEventListener('click', function() {
	onLoading()
    document.getElementById('R2100Form').submit();
  });


  document.getElementById('confirmButtonZED').addEventListener('click', function() {
	onLoading()
    document.getElementById('ZEDForm').submit();
  });


  document.getElementById('confirmButtonR2100MSP').addEventListener('click', function() {
	onLoading()
    document.getElementById('R2100MSPForm').submit();
  });

  document.getElementById('confirmButtonCompanion').addEventListener('click', function() {
	onLoading()
    document.getElementById('CompanionForm').submit();
  });


  function handleSelectYear(selectElement) {
  	const year = selectElement.value;

  	// ซ่อนทุก div ที่มี class 'summary-section'
  	document.querySelectorAll('.r2100-sector').forEach(section => {
  		section.style.display = 'none';
  	});

  	// แสดง div ที่ตรงกับปีที่เลือก
  	const selectedSection = document.getElementById(`ticket-right-${year}`);
  	if (selectedSection) {
  		selectedSection.style.display = 'block';
  	}

  }
  function handleSelectYearDefault(year) {

  	// ซ่อนทุก div ที่มี class 'summary-section'
  	document.querySelectorAll('.r2100-sector').forEach(section => {
  		section.style.display = 'none';
  	});

  	// แสดง div ที่ตรงกับปีที่เลือก
  	const selectedSection = document.getElementById(`ticket-right-${year}`);
  	if (selectedSection) {
  		selectedSection.style.display = 'block';
  	}

  }
  
  function handleGetTicketRightsAll(formAction, perno) {
    const modal = new bootstrap.Modal(document.getElementById('updateCitizenModal'));
    const $ticketData = $("#ticket-rights-data");

    // 1️⃣ แสดงข้อความ Loading ทันที
    $ticketData.html(`
      <div class="text-center my-3 text-secondary">
        <div class="spinner-border spinner-border-sm" role="status"></div>
        <span class="ms-2">Loading...</span>
      </div>
    `);

    // 2️⃣ เรียก AJAX
    $.ajax({
      url: formAction,
      type: 'POST',
      data: { perno: perno, action: 'GET_TICKET_RIGHTS_ALL' },
      success: function (response) {
        console.log('response : ', response);

        // เคลียร์ loading ออก
        $ticketData.empty();

        if (response.length === 0) {
          $ticketData.html('<div class="text-center text-muted">No data found.</div>');
          return;
        }
		document.getElementById("count-of-rights").value=response.length;
        // 3️⃣ แสดงผลข้อมูล
        for (let i = 0; i < response.length; i++) {
          let newRow = `
            <div class="row border-bottom py-2" style="padding:10px;">
              <div class="col">${response[i].ticketTypeTxid}</div>
              <div class="col">${response[i].ticketType}</div>
              <div class="col">${response[i].perNo}</div>
              <div class="col">${response[i].rightsFrom}</div>
              <div class="col">${response[i].yearOfRights}</div>
              <input type="text" id="citizen-${i}" name="citizen-${i}" value="${response[i].citizenId}" />
			  <input type="hidden" name="txid-${i}" value="${response[i].txId}" />
            </div>
          `;
          $ticketData.append(newRow);
        }
      },
      error: function (xhr, status, error) {
        console.error("Error: " + error);
        $ticketData.html(`<div class="text-danger text-center">Error loading data</div>`);
      }
    });

    // 4️⃣ แสดง Modal ทันที
    modal.show();
  }

  function handleUpdateCiitzen(){
	
	const count = document.getElementById("count-of-rights").value;
	let msg ="";
	let isPass = true;
	for(let i=0; i<count;i++){
		
		const citizen = document.getElementById(`citizen-${i}`).value;
		console.log('ciitzen : ',citizen)
		if(!citizen){
			msg="Null Value Emty\n";
			isPass=false;
			continue;	
		}
		if(citizen.length==13 && !checkSum(citizen)){
			msg=msg + ` Invaild Citizen ${citizen}\n`;
			isPass=false;
			continue;	
		}
		console.log("msg ",msg)
		
	}
	
	
	if(isPass){
		onLoading();
		document.getElementById("update-citizen-form").submit();
	}else{
		common_Noti('error',msg)
	}
	
  }
  
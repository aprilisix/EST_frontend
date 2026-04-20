var count = 0;

function changeId(){

return 'select-' + (count++);
}

function updateDestination() {
    var originSelect = document.getElementById('origin');
    var destinationSelect = document.getElementById('destination');
    
    var originSelectRoundTrip = document.getElementById('originRoundTrip');
    var destinationSelectRoundTrip = document.getElementById('destinationRoundTrip');

    function copyOptions(srcSelect, destSelect) {
        destSelect.innerHTML = '<option disabled selected value="">Select</option>';

        var options = srcSelect.querySelectorAll('option:not(:disabled)');
        options.forEach(function(option) {
            var newOption = document.createElement('option');
            newOption.value = option.value;
            newOption.textContent = option.textContent;
            destSelect.appendChild(newOption);
        });

        destSelect.value = '';
    }
    
    var newIdRoundTrip = changeId();
    originSelectRoundTrip.id = newIdRoundTrip;
    destinationSelectRoundTrip.id = newIdRoundTrip + 'select-';
    

    copyOptions(originSelect, destinationSelect);
    copyOptions(originSelectRoundTrip, destinationSelectRoundTrip);
    
}

document.getElementById('addNewRow').addEventListener('click', function() {
var newSelect = document.createElement('select');
newSelect.id = changeId();
newSelect.innerHTML = '<option disabled selected>Select</option>';
document.body.appendChild(newSelect);
updateDestination();

});



document.querySelectorAll('input[name="zone_class"]').forEach(function (radio) {
   radio.addEventListener('change', function () {
     const businessOption = document.getElementById('business-travel-option');
	 const ticket=document.getElementById('ticket_type').value;
	 console.log("ticket : ",ticket )
	 if(ticket==="R1100D" || ticket==="R2100"){
		businessOption.style.display = 'none';
	 }else {
		if (this.value === 'ZHZPA' || this.value === 'ZLZEI' || this.value==='ZLZEC') {
		  businessOption.style.display = 'none';
		} else {
		  businessOption.style.display = 'block';
		}
	 }

   });
 });


 document.querySelectorAll('input[name="ticket_type"]').forEach(function (radio) {
    radio.addEventListener('change', function () {

	  const premiumOption = document.getElementById('premium-travel-option');
	  const businessOption = document.getElementById('business-travel-option');
	  document.getElementById("ticket_type").value=this.value;
      if (this.value === 'R1100D' || this.value === 'R2100') {
        businessOption.style.display = 'none';
		premiumOption.style.display = 'none';
      } else {
        businessOption.style.display = 'block';
		premiumOption.style.display = 'block';
      }

	  
	  
	  
    });
  });
  
  document.querySelectorAll('input[name="ticket_type"]').forEach(function (radio) {
      radio.addEventListener('change', function () {

          // reset radio
          document.querySelectorAll('input[name="zone_class"]').forEach(el => el.checked = false);
          document.querySelectorAll('input[name="travel_class"]').forEach(el => el.checked = false);

          // reset select
          document.querySelectorAll('select').forEach(function (select) {
              select.value = '';
          });

          // reset destination
//          const destination = document.getElementById("destination");
//          if (destination) {
//              destination.innerHTML = '<option disabled selected value="">Select</option>';
//          }
//
//		  
//		  
//          const destinationRound = document.getElementById("destinationRoundTrip");
//          if (destinationRound) {
//              destinationRound.innerHTML = '<option disabled selected value="">Select</option>';
//          }

          const container = document.querySelector('.input-group-dynamic-row-container');
          if (container) {
              const rows = container.querySelectorAll('.input-group-row');
              rows.forEach((row, index) => {
                  if (index !== 0) {
                      row.remove();
                  }
              });
          }

      });
  });
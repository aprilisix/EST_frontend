function handleSelectYear(selectElement) {
	const year = selectElement.value;

	document.querySelectorAll('.r2100-sector').forEach(section => {
		section.style.display = 'none';
	});

	const selectedSection = document.getElementById(`ticket-right-${year}`);
	if (selectedSection) {
		selectedSection.style.display = 'block';
	}

}
function handleSelectYearDefault(year) {

	document.querySelectorAll('.r2100-sector').forEach(section => {
		section.style.display = 'none';
	});
	const selectedSection = document.getElementById(`ticket-right-${year}`);
	if (selectedSection) {
		selectedSection.style.display = 'block';
	}

}
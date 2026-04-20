function updateSubmitButtonState() {
  var systemType = window.systemType;
  var systemEstaff = window.systemEstaff;
  var systemExstaff = window.systemExstaff;
  var selectedItems;

  if (systemType === systemEstaff || systemType === systemExstaff) {
    selectedItems = document.querySelectorAll('input[name="selectedItems"]:checked');
  } else {
    console.error('type not found');
    return;
  }

  // ดึงค่าจาก data-identification-number
  const values = Array.from(selectedItems).map(item => item.dataset.identificationNumber);
  console.log("Selected identification numbers: ", values);

  const submitButton = document.getElementById('submitBtn');
  
  if (action === "edit") {
    submitButton.disabled = selectedItems.length != 1;
  } else {
    submitButton.disabled = selectedItems.length > 3 || selectedItems.length < 1;
  }
}

function showSelectedInModal() {
  var systemType = window.systemType;
  var systemEstaff = window.systemEstaff;
  var systemExstaff = window.systemExstaff;
  var selectedItems;
  var hiddenInputName;
  var attributeName;

  if (systemType === systemEstaff) {
    selectedItems = document.querySelectorAll('input[name="selectedItems"]:checked');
    hiddenInputName = 'selectedItemsHidden';
    attributeName = 'data-identification-number';
  } else if (systemType === systemExstaff) {
    selectedItems = document.querySelectorAll('input[name="selectedItems"]:checked');
    hiddenInputName = 'selectedcitizenIdHidden';
    attributeName = 'data-citizen-id';
  } else {
    console.error('type not found');
    return;
  }
  
  
  const values = Array.from(selectedItems).map(item => item.dataset.identificationNumber);
 
  

  const result = values.join(",");
  console.log("result: ", result);
  
  document.getElementById("selectedItemsHidden").value=result;
  
  const modalBody = document.querySelector('#selectedChildModal .modal-body ul');
  modalBody.innerHTML = '';

  const ids = [];
  
  selectedItems.forEach(item => {
    const listItem = document.createElement('li');
    const paragraph = document.createElement('p');
    const id = item.getAttribute(attributeName);
    ids.push(id);

    const text = item.value;
    const strong = document.createElement('strong');
    strong.textContent = text;

    paragraph.appendChild(strong);
    listItem.appendChild(paragraph);
    modalBody.appendChild(listItem);
  });

  document.getElementById(hiddenInputName).value = ids.join(',');

  document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());

  const modal = new bootstrap.Modal(document.getElementById('selectedChildModal'));
  modal.show();

  document.getElementById('selectedChildModal').addEventListener('hidden.bs.modal', function () {
    document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
  });
}
document.querySelectorAll('input[name="selectedItems"], input[name="citizenID"]').forEach(item => {
  item.addEventListener('change', () => {
    updateSubmitButtonState();
  });
});

document.getElementById('submitBtn').addEventListener('click', (event) => {
  event.preventDefault();

  const systemType = window.systemType;
  const systemEstaff = window.systemEstaff;
  const systemExstaff = window.systemExstaff;
  let selectedItems;

  if (systemType === systemEstaff) {
    selectedItems = document.querySelectorAll('input[name="selectedItems"]:checked');
  } else if (systemType === systemExstaff) {
    selectedItems = document.querySelectorAll('input[name="citizenID"]:checked');
  } else {
    console.error('type not found');
    return;
  }

  if (selectedItems.length <= 3) {
    showSelectedInModal();
  }
});

document.getElementById('confirmSelectedChildButton').addEventListener('click', () => {
  var selectedIds = [];
  var checkboxes = document.querySelectorAll('input[name="selectedItems"]:checked');

  checkboxes.forEach(checkbox => {
    var id = checkbox.getAttribute('data-identification-number');
    if (id) {
      selectedIds.push(id);
    }
  });

  document.getElementById('hiddenIdentifications').value = selectedIds.join(',');
});


document.getElementById('confirmSelectedChildButton').addEventListener('click', () => {
  var selectedIds = [];
  var checkboxes = document.querySelectorAll('input[name="citizenID"]:checked');

  checkboxes.forEach(checkbox => {
    var id = checkbox.getAttribute('data-citizen-id');
    if (id) {
      selectedIds.push(id);
    }
  });

  document.getElementById('hiddenIdentifications').value = selectedIds.join(',');
});

$( document ).ready(function() {
  const submitButton = document.getElementById('submitBtn');
  submitButton.disabled = true;
});
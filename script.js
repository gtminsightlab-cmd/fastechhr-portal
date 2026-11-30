// FastechHR Portal Scripts
function explainProposal() {
  const file = document.getElementById('proposalFile').files[0];
  const explainer = document.getElementById('explainer');
  if (!file) {
    alert('Please upload a proposal first.');
    return;
  }
  explainer.style.display = 'block';
  explainer.innerHTML = '<div class="notice"><strong>Proposal Explainer</strong><br>Key numbers will appear here. Voice stays general. Amounts shown on screen only.</div>';
}

function fillDocuments() {
  const company = document.getElementById('companyName').value;
  const owner = document.getElementById('ownerName').value;
  const filled = document.getElementById('filledDocs');
  if (!company || !owner) {
    alert('Please enter company name and owner name.');
    return;
  }
  filled.style.display = 'block';
  filled.innerHTML = '<div class="notice"><strong>Documents Ready</strong><br>CSA and Payroll Carve-Out have been filled with the information above. Download buttons will be enabled once templates are connected.</div>';
}
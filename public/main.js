// Zakładki
function showTab(tabId) {
  document.querySelectorAll('.tab').forEach(t => t.style.display = 'none');
  document.getElementById(tabId).style.display = 'block';
}
showTab('pacjenci');

// LocalStorage helper
function saveData(key, item) {
  let data = JSON.parse(localStorage.getItem(key)) || [];
  data.push(item);
  localStorage.setItem(key, JSON.stringify(data));
}

function loadData(key, ulId, formatter) {
  const data = JSON.parse(localStorage.getItem(key)) || [];
  const ul = document.getElementById(ulId);
  ul.innerHTML = '';
  data.forEach(item => {
    const li = document.createElement('li');
    li.textContent = formatter(item);
    ul.appendChild(li);
  });
}

// Pacjenci
document.getElementById('formPacjenci').addEventListener('submit', e=>{
  e.preventDefault();
  const pacjent = {
    imie: document.getElementById('pImie').value,
    nazwisko: document.getElementById('pNazwisko').value,
    data: document.getElementById('pData').value,
    info: document.getElementById('pInfo').value
  };
  saveData('pacjenci', pacjent);
  loadData('pacjenci','listaPacjentow',p=>`${p.imie} ${p.nazwisko} (${p.data}) - ${p.info}`);
  e.target.reset();
});
loadData('pacjenci','listaPacjentow',p=>`${p.imie} ${p.nazwisko} (${p.data}) - ${p.info}`);

// Procedury
document.getElementById('formProcedury').addEventListener('submit', e=>{
  e.preventDefault();
  const proc = {
    pacjent: document.getElementById('procPacjent').value,
    opis: document.getElementById('procOpis').value,
    data: document.getElementById('procData').value
  };
  saveData('procedury', proc);
  loadData('procedury','listaProcedur',p=>`${p.pacjent}: ${p.opis} (${p.data})`);
  e.target.reset();
});
loadData('procedury','listaProcedur',p=>`${p.pacjent}: ${p.opis} (${p.data})`);

// Recepty
document.getElementById('formRecepty').addEventListener('submit', e=>{
  e.preventDefault();
  const rec = {
    pacjent: document.getElementById('recPacjent').value,
    lek: document.getElementById('recLek').value,
    dawka: document.getElementById('recDawka').value,
    data: document.getElementById('recData').value
  };
  saveData('recepty', rec);
  loadData('recepty','listaRecept',r=>`${r.pacjent}: ${r.lek} ${r.dawka} (${r.data})`);
  e.target.reset();
});
loadData('recepty','listaRecept',r=>`${r.pacjent}: ${r.lek} ${r.dawka} (${r.data})`);

// Leki
document.getElementById('formLeki').addEventListener('submit', e=>{
  e.preventDefault();
  const lek = {
    nazwa: document.getElementById('lekNazwa').value,
    ilosc: document.getElementById('lekIlosc').value,
    jednostka: document.getElementById('lekJednostka').value
  };
  saveData('leki', lek);
  loadData('leki','listaLekow',l=>`${l.nazwa}: ${l.ilosc} ${l.jednostka}`);
  e.target.reset();
});
loadData('leki','listaLekow',l=>`${l.nazwa}: ${l.ilosc} ${l.jednostka}`);

// Status ratownika
function setStatus(status){
  localStorage.setItem('statusRatownik', status);
  alert('Status ustawiony: ' + status);
}

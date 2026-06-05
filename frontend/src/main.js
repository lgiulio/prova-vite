document.querySelector('#app').innerHTML = `
  <h1>Gestione Clienti</h1>

  <input id="nome" placeholder="Nome cliente">
  <button id="salva">Salva</button>

  <hr>

  <ul id="lista"></ul>
`;

const lista = document.getElementById('lista');

async function caricaClienti() {

  const response = await fetch(
    'http://localhost:3000/clienti'
  );

  const clienti = await response.json();

  lista.innerHTML = clienti
    .map(c => `<li>${c.id} - ${c.nome}</li>`)
    .join('');
}

document
  .getElementById('salva')
  .addEventListener('click', async () => {

    const nome =
      document.getElementById('nome').value;

    if (!nome) return;

    await fetch(
      'http://localhost:3000/clienti',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ nome })
      }
    );

    document.getElementById('nome').value = '';

    caricaClienti();
  });

caricaClienti();
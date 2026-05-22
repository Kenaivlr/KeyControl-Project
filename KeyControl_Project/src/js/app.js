import {
  setores
} from "./data.js";

import {

  STORAGE_KEY,
  getRegistros,
  saveRegistro,
  removeRegistro,
  updateRegistro

} from "./storage.js";

import {

  openModal,
  closeModal

} from "./modal.js";

import {
  initSession
} from "./auth.js";

const form = document.getElementById("registroForm");
const tableBody = document.getElementById("tableBody");
const setorSelect = document.getElementById("setor");
const salaSelect = document.getElementById("sala");
const searchInput = document.getElementById("searchInput");

const editForm = document.getElementById("editForm");
const editSetor = document.getElementById("editSetor");
const editSala = document.getElementById("editSala");
const menuDropdown = document.getElementById("menuDropdown")
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");

let devolucaoId = null;


function loadSetores() {

  setorSelect.innerHTML = "";
  editSetor.innerHTML = "";

  Object.keys(setores).forEach(setor => {

    setorSelect.innerHTML +=
      `<option>${setor}</option>`;

    editSetor.innerHTML +=
      `<option>${setor}</option>`;

  });

  loadSalas();
  loadEditSalas();

}

function loadSalas() {

  salaSelect.innerHTML = "";

  setores[setorSelect.value].forEach(sala => {

    salaSelect.innerHTML +=
      `<option>${sala}</option>`;

  });

}

function loadEditSalas() {

  editSala.innerHTML = "";

  setores[editSetor.value].forEach(sala => {

    editSala.innerHTML +=
      `<option>${sala}</option>`;

  });

}

setorSelect.addEventListener("change", loadSalas);
editSetor.addEventListener("change", loadEditSalas);

function renderStats() {

  const registros = getRegistros();

  const emUso = registros.filter(item => item.emUso).length;

  let totalSalas = 0;

  Object.values(setores).forEach(salas => {
    totalSalas += salas.length;

  });

  const disponiveis = totalSalas - emUso;

  document.getElementById("totalRegistros").innerText = registros.length;

  document.getElementById("emUso").innerText = emUso;

  document.getElementById("disponiveis").innerText = disponiveis;

  renderPopupKeys();

}

function getSession() {
  return JSON.parse(
    localStorage.getItem(
      "keycontrol_session"
    )
  );
}

function renderTable() {

  tableBody.innerHTML = "";

  const session = getSession();

  const search =
    searchInput.value.toLowerCase();

  const registros = getRegistros()
    .filter(item => {

      return (

        item.responsavel
          .toLowerCase()
          .includes(search)
        ||
        item.setor
          .toLowerCase()
          .includes(search)
        ||
        item.sala
          .toLowerCase()
          .includes(search)
      );
    });

  registros.forEach(item => {

    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${item.setor}</td>
      <td>${item.sala}</td>
      <td>${item.responsavel}</td>
      <td>${item.turno}</td>
      <td>${item.emUso ? "Em uso" : "Disponível"}</td>
      <td>${item.retirada || "-"}</td>
      <td>${item.devolucao || "-"}</td>
      <td>

        ${item.emUso ? `
            <button
              class="return-btn"
              onclick="devolverChave(${item.id})"
            >
              Devolver
            </button>
          `
        : `
            <span class = "returned">
              Devolvida
            </span>
          `
      }
        ${session?.tipo === "admin"
        ? `
            <button 
              class = "edit-btn"
              onclick = "editRegistro(${item.id})"
            >
              Editar
            </button>

            <button 
              class = "delete-btn"
              onclick = "deleteRegistroItem(${item.id})"
            >
              Excluir
            </button>
          `
        : ""
      }
        </td>
        `;
    tableBody.appendChild(tr);
  });

  renderStats();
  renderPopupKeys();

}

function deleteRegistroItem(id) {

  removeRegistro(id);

  renderTable();

}

function editRegistro(id) {

  const registro = getRegistros()
    .find(item => item.id === id);

  document.getElementById("editId").value =
    registro.id;

  editSetor.value = registro.setor;

  loadEditSalas();

  editSala.value = registro.sala;

  document.getElementById("editResponsavel").value =
    registro.responsavel;

  document.getElementById("editTurno").value =
    registro.turno;

  openModal();

}

editForm.addEventListener("submit", function (e) {

  e.preventDefault();

  const id =
    Number(document.getElementById("editId").value);

  updateRegistro(id, {
    setor: editSetor.value,
    sala: editSala.value,
    responsavel:
      document.getElementById("editResponsavel").value,
    turno:
      document.getElementById("editTurno").value
  });

  closeModal();

  renderTable();

});

// geração do token da chave de devolução de chave
function gerarToken() {
  return "LT-" +
    Math.floor(
      10000 + Math.random() * 90000
    );
}

function showTokenModal(token) {

  //modal para onde ira aparecer o token
  document.getElementById("tokenText").innerText = token;

  document.getElementById("tokenModal").classList.add("active");
}

function closeTokenModal() {

  document.getElementById("tokenModal").classList.remove("active");

}

form.addEventListener("submit", function (e) {

  e.preventDefault();

  const setor = setorSelect.value;
  const sala = salaSelect.value;
  const turnoSelecionado =
    document.getElementById(
      "turno"
    ).value;

  const turnoAtual =
    getTurnoAtual();

  if (!turnoAtual) {

    alert(
      "A empresa está fora do horário de funcionamento."
    );

    return;

  }

  if (turnoSelecionado !== turnoAtual) {

    alert(

      `Você só pode registrar chaves no turno atual: ${turnoAtual}`

    );

    return;

  }

  const registros = getRegistros();

  const conflito = registros.find(item =>
    item.setor === setor &&
    item.sala === sala &&
    item.emUso
  );

  if (conflito) {

    alert("Essa sala já está em uso neste setor.");

    return;

  }

  const registro = {
    id: Date.now(),
    setor,
    sala,
    responsavel:
      document.getElementById("responsavel").value,
    turno:
      document.getElementById("turno").value,
    retirada:
      new Date().toLocaleTimeString(),

    devolucao: null,

    token: gerarToken(),

    emUso: true

  };

  saveRegistro(registro);

  showTokenModal(registro.token)

  form.reset();

  loadSalas();

  renderTable();

});

searchInput.addEventListener("input", renderTable);

loadSetores();
renderTable();

function devolverChave(id) {

  devolucaoId = id;

  document.getElementById(
    "returnModal"
  ).classList.add("active");

}

function closeReturnModal() {

  document.getElementById(
    "returnModal"
  ).classList.remove("active");

}

function confirmDevolucao() {
  const tokenDigitado = document.getElementById("returnTokenInput").value;

  const registros = getRegistros();

  const registro = registros.find(item => item.id === devolucaoId);

  if (tokenDigitado !== registro.token) {
    alert("Token Inválido")

    return;

  }

  const updated = registros.map(item => {
    if (item.id === devolucaoId) {
      return {
        ...item,
        emUso: false,

        devolucao: new Date()
          .toLocaleTimeString()
      };
    }
    return item;
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  closeReturnModal();
  document.getElementById("returnTokenInput").value = "";

  renderTable()

}

function renderPopupKeys() {

  const popup = document.getElementById("availabelPopup");

  popup.innerHTML = "";

  const registros = getRegistros();

  const salasEmUso =
    registros
      .filter(item => item.emUso)
      .map(item => `${item.setor}-${item.sala}`

      );
  Object.entries(setores)
    .forEach(([setor, salas]) => {
      salas.forEach(sala => {

        const salaId = `${setor}-${sala}`;

        if (!salasEmUso.includes(salaId)) {

          popup.innerHTML += `
        <div class="popup-item">
          ${setor} - ${sala}
        </div>
        `;
        }
      });
    });
}

themeToggle.addEventListener("click", toggleTheme);

function toggleTheme() {
  document.body.classList.toggle(
    "dark-mode"
  );

  const isDark = document.body.classList.contains(
    "dark-mode"
  );

  localStorage.setItem(
    "keycontrol_theme",
    isDark ? "dark" : "light"
  );

  themeToggle.innerText =
    isDark
      ? "☀️ Light Mode"
      : "🌙 Dark Mode";

}

menuToggle.addEventListener(
  "click",
  () => {

    menuDropdown.classList.toggle(
      "active"
    );

  }
);

document.addEventListener(
  "click",
  (e) => {

    if (

      !menuToggle.contains(e.target)
      &&

      !menuDropdown.contains(e.target)

    ) {

      menuDropdown.classList.remove(
        "active"
      );

    }

  }
);

function loadTheme() {

  const savedTheme =
    localStorage.getItem(
      "keycontrol_theme"
    );

  if (savedTheme === "dark") {

    document.body.classList.add(
      "dark-mode"
    );

    themeToggle.innerText =
      "☀️ Light Mode";

  } else {
    document.body.classList.remove(
      "dark-mode"
    );

    themeToggle.innerText =
      "🌙 Dark Mode";
  }

}

function verificarFechamento() {
  const agora = new Date();

  const hora = agora.getHours();

  const minutos = agora.getMinutes();

  if (hora === 12 && minutos === 0 || hora === 17 && minutos === 30 || hora === 22 && minutos === 0) {
    const registros = getRegistros();
    const existeChaveEmUso = registros.some(item => item.emUso)
    if (existeChaveEmUso) {
      console.log("Ainda existe chaves em uso.");
      return;

    }
    localStorage.removeItem(STORAGE_KEY);

    renderTable();

    alert("Registros encerrados automaticamente.")
  }
}

setInterval(
  verificarFechamento, 60000
)

/*função pdf */
function generatePDF() {

  const { jsPDF } = window.jspdf;

  const doc =
    new jsPDF();

  const registros =
    getRegistros();

  const agora =
    new Date();

  const data =
    agora.toLocaleDateString();

  const hora =
    agora.toLocaleTimeString();

  doc.setFontSize(18);

  doc.text(
    "Relatório KeyControl",
    14,
    20
  );

  doc.setFontSize(11);

  doc.text(
    `Data: ${data}`,
    14,
    30
  );

  doc.text(
    `Hora: ${hora}`,
    14,
    37
  );

  const tableData =
    registros.map(item => [

      item.setor,
      item.sala,
      item.responsavel,
      item.turno,
      item.emUso
        ? "Em uso"
        : "Devolvida",

      item.retirada || "-",
      item.devolucao || "-"

    ]);

  doc.autoTable({

    startY: 50,

    head: [[

      "Setor",
      "Sala",
      "Responsável",
      "Turno",
      "Status",
      "Retirada",
      "Devolução"

    ]],

    body: tableData,

    theme: "grid",

    styles: {

      fontSize: 10,

      cellPadding: 3

    },

    headStyles: {

      fillColor: [41, 128, 185]

    }

  });

  doc.save(
    `Relatorio-${data}.pdf`
  );

}

function getTurnoAtual() {

  const hora = new Date().getHours();


  if (hora >= 6 && hora < 12) {
    return "Manhã";
  }

  if (hora >= 12 && hora < 18) {
    return "Tarde";
  }

  if (hora >= 18 && hora < 23) {
    return "Noite";
  }

  return null;
}


loadTheme();


window.generatePDF = generatePDF;
window.devolverChave = devolverChave;
window.confirmDevolucao = confirmDevolucao;
window.closeReturnModal = closeReturnModal
window.closeTokenModal = closeTokenModal
window.editRegistro = editRegistro;
window.deleteRegistroItem = deleteRegistroItem;




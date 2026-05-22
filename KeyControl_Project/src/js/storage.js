
export const STORAGE_KEY = "keycontrol_registros";

export function getRegistros() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function saveRegistro(registro) {

  const registros = getRegistros();

  registros.push(registro);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(registros)
  );

}

export function removeRegistro(id) {

  const registros = getRegistros()
    .filter(item => item.id !== id);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(registros)
  );

}

export function updateRegistro(id, updatedData) {

  const registros = getRegistros();

  const updated = registros.map(item => {

    if (item.id === id) {

      return {
        ...item,
        ...updatedData
      };

    }

    return item;

  });

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );

}

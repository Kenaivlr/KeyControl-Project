
const modal = document.getElementById("modal");
const closeModalBtn = document.getElementById("closeModal");

export function openModal() {
  modal.classList.add("active");
}

export function closeModal() {
  modal.classList.remove("active");
}

closeModalBtn.addEventListener("click", closeModal);

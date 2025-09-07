const form = document.getElementById("uploadForm");
const logoInput = document.getElementById("logoInput");
const logicInput = document.getElementById("designLogic");
const gallery = document.getElementById("gallery");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const files = logoInput.files;
  const logicText = logicInput.value;

  if (files.length === 0 || !logicText.trim()) {
    alert("Please select at least one logo and provide design logic.");
    return;
  }

  Array.from(files).forEach(file => {
    const reader = new FileReader();
    reader.onload = function (event) {
      const card = document.createElement("div");
      card.className = "card";

      const img = document.createElement("img");
      img.src = event.target.result;

      const desc = document.createElement("p");
      desc.textContent = logicText;

      // --- Buttons ---
      const btnContainer = document.createElement("div");
      btnContainer.style.marginTop = "10px";
      btnContainer.style.display = "flex";
      btnContainer.style.justifyContent = "center";
      btnContainer.style.gap = "10px";

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.style.background = "#dc3545";
      deleteBtn.style.border = "none";
      deleteBtn.style.color = "white";
      deleteBtn.style.padding = "6px 12px";
      deleteBtn.style.borderRadius = "6px";
      deleteBtn.style.cursor = "pointer";

      deleteBtn.addEventListener("click", () => {
        gallery.removeChild(card);
      });

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit Logic";
      editBtn.style.background = "#28a745";
      editBtn.style.border = "none";
      editBtn.style.color = "white";
      editBtn.style.padding = "6px 12px";
      editBtn.style.borderRadius = "6px";
      editBtn.style.cursor = "pointer";

      editBtn.addEventListener("click", () => {
        const newLogic = prompt("Update design logic:", desc.textContent);
        if (newLogic !== null && newLogic.trim() !== "") {
          desc.textContent = newLogic;
        }
      });

      btnContainer.appendChild(editBtn);
      btnContainer.appendChild(deleteBtn);

      // Append elements
      card.appendChild(img);
      card.appendChild(desc);
      card.appendChild(btnContainer);
      gallery.appendChild(card);
    };
    reader.readAsDataURL(file);
  });

  form.reset();
});
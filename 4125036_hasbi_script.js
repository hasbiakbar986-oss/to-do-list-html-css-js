// Mengambil elemen HTML yang diperlukan
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const taskCount = document.getElementById("taskCount");

// Menambahkan tugas ketika form dikirim (tombol diklik atau Enter ditekan)
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskName = taskInput.value.trim();

  // Mencegah tugas kosong ditambahkan
  if (taskName === "") {
    alert("Tugas tidak boleh kosong!");
    taskInput.focus();
    return;
  }

  // Membuat elemen tugas baru menggunakan createElement
  const taskItem = document.createElement("li");
  taskItem.classList.add("task-item");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.setAttribute("aria-label", "Tandai tugas selesai");

  const taskText = document.createElement("span");
  taskText.classList.add("task-text");
  taskText.textContent = taskName;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.classList.add("delete-button");
  deleteButton.textContent = "Hapus";

  // Menandai tugas selesai dan mengubah tampilannya
  checkbox.addEventListener("change", function () {
    taskItem.classList.toggle("completed");
  });

  // Menghapus tugas dari daftar menggunakan remove()
  deleteButton.addEventListener("click", function () {
    taskItem.remove();
    updateTaskInfo();
  });

  // Memasukkan elemen-elemen ke dalam item tugas
  taskItem.appendChild(checkbox);
  taskItem.appendChild(taskText);
  taskItem.appendChild(deleteButton);

  // Menempelkan item tugas ke daftar menggunakan appendChild()
  taskList.appendChild(taskItem);

  // Mengosongkan input setelah tugas berhasil ditambahkan
  taskInput.value = "";
  taskInput.focus();

  updateTaskInfo();
});

// Memperbarui jumlah tugas dan pesan ketika daftar kosong
function updateTaskInfo() {
  const totalTasks = taskList.children.length;
  taskCount.textContent = totalTasks + (totalTasks === 1 ? " tugas" : " tugas");
  emptyMessage.hidden = totalTasks > 0;
}

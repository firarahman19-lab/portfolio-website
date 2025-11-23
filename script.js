function showMessage() {
  alert("Keren! Kamu sudah berhasil memakai JavaScript.");
}

const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('taskList');

let tasks = []; // tempat menyimpan tugas (sederhana, hanya di memori)

function render(){
  list.innerHTML = '';
  tasks.forEach((t, i) => {
    const li = document.createElement('li');
    li.textContent = t;
    const del = document.createElement('button');
    del.textContent = 'Hapus';
    del.onclick = () => { tasks.splice(i,1); render(); };
    li.appendChild(document.createTextNode(' '));
    li.appendChild(del);
    list.appendChild(li);
  });
}

addBtn.onclick = () => {
  const val = input.value.trim();
  if(!val) return alert('Tulis tugas dulu ya.');
  tasks.push(val);
  input.value = '';
  render();
};

// optional: tekan Enter untuk tambah
input.addEventListener('keypress', e => {
  if(e.key === 'Enter') addBtn.click();
});

function calc(op){
  const a = parseFloat(document.getElementById('a').value);
  const b = parseFloat(document.getElementById('b').value);
  if(isNaN(a) || isNaN(b)) return alert('Isi kedua angka dulu.');
  let res;
  if(op === '+') res = a + b;
  if(op === '-') res = a - b;
  if(op === '*') res = a * b;
  if(op === '/') {
    if(b === 0) return alert('Tidak bisa membagi dengan 0.');
    res = a / b;
  }
  document.getElementById('result').textContent = res;
}
const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");

  if (document.documentElement.classList.contains("dark")) {
    toggle.textContent = "☀️";
  } else {
    toggle.textContent = "🌙";
  }
});
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
  glow.style.left = e.pageX + "px";
  glow.style.top = e.pageY + "px";
});

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");

  if (document.documentElement.classList.contains("dark")) {
    toggle.textContent = "☀️";
  } else {
    toggle.textContent = "🌙";
  }
});
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
  glow.style.left = e.pageX + "px";
  glow.style.top = e.pageY + "px";
});

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

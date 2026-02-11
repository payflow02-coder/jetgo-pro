const order = JSON.parse(localStorage.getItem("order"));
if(!order) window.location.href = "index.html";

const courier = getRandomCourier();
let deliveryTime = 900;

document.getElementById("info").innerHTML = `
<p><b>ID:</b> ${order.id}</p>
<p>${order.from} → ${order.to}</p>
<p><b>Сома:</b> ${order.price} тг</p>
`;

function pay(bank) {
  const phone = prompt("Телефон номеріңіз:");
  if(!phone) return;

  document.getElementById("receipt").innerHTML =
  `Төлем қабылданды ✅ (${bank})`;

  showCourier();
  startTimer();
  initMap();
  notify("Курьер тағайындалды 🚚");
}

function showCourier() {
  document.getElementById("courier").innerHTML = `
  <h3>Курьер</h3>
  <p>${courier.name} (${courier.rating}⭐)</p>
  <p>${courier.car}</p>
  <a href="tel:+${courier.phone}"><button>☎ Қоңырау</button></a>
  <a href="https://wa.me/${courier.phone}" target="_blank"><button>WhatsApp</button></a>
  `;
}

function startTimer() {
  const interval = setInterval(() => {
    deliveryTime--;
    const min = Math.floor(deliveryTime/60);
    const sec = deliveryTime%60;

    document.getElementById("timer").innerText =
      `Қалған уақыт: ${min}:${sec<10?'0'+sec:sec}`;

    if(deliveryTime <= 0){
      clearInterval(interval);
      document.getElementById("status").innerText = "Жеткізілді ✅";
      notify("Тапсырыс жеткізілді");
    }
  }, 1000);
}

function initMap() {
  const map = L.map('map').setView([43.238949,76.889709], 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

  let marker = L.marker([43.238949,76.889709]).addTo(map);
  let lat = 43.238949;

  setInterval(() => {
    lat += 0.0005;
    marker.setLatLng([lat,76.889709]);
  }, 1000);
}

function downloadPDF(){
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text("JetGo Pro Чек", 20, 20);
  doc.text(`ID: ${order.id}`, 20, 30);
  doc.text(`Сома: ${order.price} тг`, 20, 40);
  doc.text(`Курьер: ${courier.name}`, 20, 50);
  doc.save("receipt.pdf");
}

function notify(text){
  if(Notification.permission !== "granted"){
    Notification.requestPermission();
  } else {
    new Notification(text);
  }
}

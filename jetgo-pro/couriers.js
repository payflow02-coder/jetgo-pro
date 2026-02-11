const couriers = [
  { name: "Арман", phone: "77001234567", rating: 4.9, car: "Toyota Prius" },
  { name: "Данияр", phone: "77005554433", rating: 4.7, car: "Hyundai Accent" },
  { name: "Нурбек", phone: "77009998877", rating: 4.8, car: "Kia Rio" },
  { name: "Алихан", phone: "77001112233", rating: 5.0, car: "Chevrolet Cobalt" }
];

function getRandomCourier() {
  return couriers[Math.floor(Math.random() * couriers.length)];
}

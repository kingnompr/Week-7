// Data spesifikasi mobil
const carSpecs = {
  'Lamborghini Aventador': {
    engine: 'V12 6.5L',
    power: '770 HP',
    acceleration: '2.8 detik',
    topSpeed: '355 km/jam',
    features: [
      'Sistem All-Wheel Drive',
      'Mode Driving Dinamis',
      'Sistem Aerodinamis Aktif',
      'Kabin Carbon Fiber Monocoque',
      'Transmisi ISR 7-speed'
    ]
  },
  'Ferrari F8 Tributo': {
    engine: 'V8 3.9L Twin-Turbo',
    power: '710 HP',
    acceleration: '2.9 detik',
    topSpeed: '340 km/jam',
    features: [
      'Ferrari Dynamic Enhancer+',
      'Side Slip Control 6.1',
      'Sistem Aerodinamis S-Duct',
      'Sistem Pengereman Karbon-Keramik',
      'Virtual Race Engineer'
    ]
  },
  'McLaren 720S': {
    engine: 'V8 4.0L Twin-Turbo',
    power: '720 HP',
    acceleration: '2.9 detik',
    topSpeed: '341 km/jam',
    features: [
      'Monocage II Carbon Chassis',
      'Proactive Chassis Control II',
      'Variable Drift Control',
      'Active Aerodynamics',
      'Folding Driver Display'
    ]
  }
};

// Mendapatkan elemen modal
const specModal = document.getElementById('specModal');
const contactModal = document.getElementById('contactModal');
const closeSpecBtn = specModal.querySelector('.close-modal');
const closeContactBtn = document.getElementById('closeContact');

// Menangani klik pada link Kontak
document.querySelector('a[href="#"]').addEventListener('click', function(e) {
  e.preventDefault();
  contactModal.style.display = 'block';
});

// Fungsi untuk menampilkan spesifikasi mobil
function showAlert(mobil) {
  const specs = carSpecs[mobil];
  
  // Update konten modal
  document.getElementById('modalTitle').textContent = mobil;
  document.getElementById('modalEngine').textContent = specs.engine;
  document.getElementById('modalPower').textContent = specs.power;
  document.getElementById('modalAcceleration').textContent = specs.acceleration;
  document.getElementById('modalTopSpeed').textContent = specs.topSpeed;
  
  // Update fitur tambahan
  const featuresList = document.getElementById('modalFeatures');
  featuresList.innerHTML = specs.features
    .map(feature => `<li>${feature}</li>`)
    .join('');
  
  // Tampilkan modal
  modal.style.display = 'block';
}

// Tutup modal spesifikasi
closeSpecBtn.onclick = function() {
  specModal.style.display = 'none';
}

// Tutup modal kontak
closeContactBtn.onclick = function() {
  contactModal.style.display = 'none';
}

// Tutup modal ketika mengklik di luar modal
window.onclick = function(event) {
  if (event.target == specModal) {
    specModal.style.display = 'none';
  }
  if (event.target == contactModal) {
    contactModal.style.display = 'none';
  }
}

// Handle form submission
function submitForm(event) {
  event.preventDefault();
  
  // Mengambil nilai dari form
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  
  // Menampilkan pesan sukses (bisa diganti dengan pengiriman ke server)
  alert(`Terima kasih ${name}!\nPesan Anda telah kami terima.\nKami akan menghubungi Anda di ${email} segera.`);
  
  // Reset form
  document.getElementById('contactForm').reset();
  
  // Tutup modal
  contactModal.style.display = 'none';
}

document.getElementById('mealForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('catName').value;
  const age = parseInt(document.getElementById('catAge').value);
  const weight = parseFloat(document.getElementById('catWeight').value);
  const foodType = document.getElementById('foodType').value;

  let suggestion = '';

  if (foodType === 'dry') {
    suggestion = `ให้อาหารเม็ดสูตรแมวโต วันละ 2 มื้อ (ประมาณ ${weight * 10} กรัมต่อมื้อ)`;
  } else if (foodType === 'wet') {
    suggestion = `ให้อาหารเปียกสูตรปลาทูน่าหรือไก่ 2-3 ซองต่อวัน`;
  } else if (foodType === 'mix') {
    suggestion = `ผสมอาหารเม็ด (ครึ่งส่วน) กับอาหารเปียก (อีกครึ่ง) วันละ 2 มื้อ`;
  } else if (foodType === 'home') {
    suggestion = `ให้เนื้อสัตว์ปรุงสุก (เช่น ไก่ต้ม/ปลานึ่ง) + ข้าว + ผักบด วันละ 2 มื้อ`;
  }

  if (age < 1) {
    suggestion += `<br><strong>คำแนะนำ:</strong> น้องยังเป็นลูกแมว ควรเพิ่มมื้ออาหารเป็น 3-4 มื้อเล็กๆ ต่อวัน`;
  }

  document.getElementById('displayName').textContent = name;
  document.getElementById('mealSuggestion').innerHTML = suggestion;
  document.getElementById('result').classList.remove('hidden');
});

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navbar').querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});
const notes = [12, 8, 15, 10, 7];

// المتوسط
const somme = notes.reduce((acc, val) => acc + val, 0);
const moyenne = somme / notes.length;

// أعلى درجة
const meilleure = Math.max(...notes);

// عدد الدرجات ≥ 10
const nbAdmis = notes.filter(note => note >= 10).length;

// الطباعة
console.log(`الدرجات : ${notes}`);
console.log(`المتوسط : ${moyenne.toFixed(2)}`);
console.log(`أعلى درجة : ${meilleure}`);
console.log(`عدد الدرجات ≥ 10 : ${nbAdmis}`);

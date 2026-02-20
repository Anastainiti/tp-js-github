function infosEtudiant(nom, note) {
    let resultat = note >= 10 ? "ناجح" : "راسب";
    return `${nom} : ${note}/20 → ${resultat}`;
}

// اختبار
console.log(infosEtudiant("هبة", 14)); // هبة : 14/20 → ناجح
console.log(infosEtudiant("عمر", 8));  // عمر : 8/20 → راسب

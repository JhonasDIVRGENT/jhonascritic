export const calculateAverage = (numbers = []) => {
  if (!numbers.length) return null;
  const total = numbers.reduce((acc, current) => acc + current, 0);
  return Math.round((total / numbers.length) * 10) / 10;
};

export const classifyScore = (score) => {
  if (score === null || Number.isNaN(score)) return "Sin calificaciones";
  if (score >= 75) return "Generalmente favorable";
  if (score >= 50) return "Mixto o promedio";
  return "Generalmente desfavorable";
};

const calcular_media = (notas) => {
  let nota_final = 0;
  for (let i = 0; i < notas.length; i++) {
    nota_final += notas[i];
  }
  nota_final /= notas.length;
  return nota_final;
};

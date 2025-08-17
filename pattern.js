
for (row = 1; row <= 6; row++) {
  str = "";

  for (col = 6; col >= 6- row; col--) {
    str += " ";
  }
  for (star = 1; star <= row; star++) {
    if (star == 1 || star == row || row == 6) {
      str += "*";
    } else {
      str += " ";
    }
  }
  console.log(str);
}

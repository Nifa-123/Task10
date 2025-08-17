for (row = 1; row <= 5; row++) {
  str = "";

  for (col = 1; col <= 5 - row; col++) {
    str += " ";
  }
  for (star = 1; star <= 2 * row - 1; star++) {
    if (star == 1 || star == 2 * row - 1 || row == 5) {
      str += "*";
    } else {
      str += " ";
    }
  }
  console.log(str);
}

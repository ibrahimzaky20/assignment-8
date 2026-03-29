function romanToInt(str) {
  const hashTable = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };
  let result = 0;
  for (let i = 0; i < str.length; i++) {
    const current = hashTable[str[i]];
    const next = hashTable[str[i + 1]];

    if (current < next) {
      result += next - current;
      i++;
    } else {
      result += current;
    }
  }

  return result;
}

console.log(romanToInt("MCMXCIV"));
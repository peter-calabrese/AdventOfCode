import fileRead from "../fileRead.js";

async function main() {
  const data = await fileRead("./input.txt");
  let ans = 1;
  let ans2 = 1;
  const map = new Map();

  for (const el of data) {
    map.set(el, (map.get(el) ?? 0) + 1);
  }
  const sortedMap = new Map([...map.entries()].sort((a, b) => b[1] - a[1]));

  const firstThreeKeys = [...sortedMap.keys()].slice(0, 3);
  const lastThreeKeys = [...sortedMap.keys()].slice(
    sortedMap.size - 3,
    sortedMap.size,
  );
  console.log(firstThreeKeys);
  firstThreeKeys.forEach((el) => (ans *= el));
  lastThreeKeys.forEach((el) => (ans2 *= el));
  console.log(ans);
  console.log(ans2);
}

main();

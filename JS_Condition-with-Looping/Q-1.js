//  Q-1:Print numbers from 1 to 10, but skip numbers divisible by 3

for (let i = 1; i <= 10; i++) {
  if (i % 3 === 0) {
    continue;
  }
  console.log(i);
}

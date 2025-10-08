// Promise Version

function EmitRandomNumberPromise(attempt = 1, maxAttempts = 10) {
  console.log(`Attempt #${attempt}. EmitRandomNumber is called.`);

  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("2 seconds have lapsed.");
      const randomNumber = Math.floor(Math.random() * 101);
      console.log(`Random number generated is ${randomNumber}.`);
      console.log("- - - - -");
      resolve(randomNumber);
    }, 2000);
  }).then((randomNumber) => {
    if (randomNumber <= 80 && attempt < maxAttempts) {
      return EmitRandomNumberPromise(attempt + 1, maxAttempts);
    } else {
      console.log("Process completed (Promise Version).");
    }
  });
}

EmitRandomNumberPromise();

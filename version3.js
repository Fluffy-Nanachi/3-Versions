// async/aait version
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function EmitRandomNumberAsync(attempt = 1, maxAttempts = 10) {
  console.log(`Attempt #${attempt}. EmitRandomNumber is called.`);
  await delay(2000);

  console.log("2 seconds have lapsed.");
  const randomNumber = Math.floor(Math.random() * 101);
  console.log(`Random number generated is ${randomNumber}.`);
  console.log("- - - - -");

  if (randomNumber <= 80 && attempt < maxAttempts) {
    await EmitRandomNumberAsync(attempt + 1, maxAttempts);
  } else {
    console.log("Process completed (Async/Await Version).");
  }
}

EmitRandomNumberAsync();

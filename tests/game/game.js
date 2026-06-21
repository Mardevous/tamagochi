export function startLoop(pet) {
  setInterval(() => {
    pet.hunger++
  }, 1000);
};
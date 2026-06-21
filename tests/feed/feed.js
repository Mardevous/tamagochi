export function feed(pet) {
  pet.hunger = Math.max(0, pet.hunger - 10);
};
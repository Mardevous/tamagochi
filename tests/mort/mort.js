export function checkStatus(pet) {
  if (pet.hunger >= 100) {
    pet.alive = false
  };
};
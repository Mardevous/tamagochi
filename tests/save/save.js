export async function savePet() {
  const response = await fetch('/save')

  return response.json();
};
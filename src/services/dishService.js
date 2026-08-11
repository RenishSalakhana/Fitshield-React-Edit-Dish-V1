export const saveDish = async (payload) => {
  await new Promise((resolve) => setTimeout(resolve, 450));
  console.log('Fitshield update payload:', payload); // paylaod console
  return payload;
};

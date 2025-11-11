export function fetchProductBySaltWater(): Promise<{ data: { success: boolean; products: any[] } }> {
  return new Promise(async (resolve, reject) => {
    try {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/fishproducts/seawater`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const dataSaltFish = await response.json();
      // if(dataSaltFish.length == 0)  console.log("Zero")
      resolve({ data: dataSaltFish }); 
    } catch (error) {
      console.error("Error fetching Salt Fish details:", error);
      reject(error);
    }
  });
}
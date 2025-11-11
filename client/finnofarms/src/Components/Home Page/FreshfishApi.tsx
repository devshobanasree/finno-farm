export function fetchProductByFreshFish(): Promise<{ data: { success: boolean; products: any[] } }> {
    return new Promise(async (resolve, reject) => {
      try {
        
        const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/fishproducts/freshwater`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const dataff = await response.json();
        resolve({ data: dataff }); 
      } catch (error) {
        reject(error);
      }
    });
  }
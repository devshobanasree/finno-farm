export function fetchProductByFruit(): Promise<{ data: { success: boolean; products: any[] } }> {
    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/products/Fruit`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const datafruit = await response.json();
        resolve({ data: datafruit }); 
      } catch (error) {
        reject(error);
      }
    });
  }
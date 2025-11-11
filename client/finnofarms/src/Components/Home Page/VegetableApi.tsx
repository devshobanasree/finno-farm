export function fetchProductByVeg(): Promise<{ data: { success: boolean; products: any[] } }> {
    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/products/Vegetable`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const dataveg = await response.json();
        resolve({ data: dataveg }); 
      } catch (error) {
        reject(error);
      }
    });
  }
  
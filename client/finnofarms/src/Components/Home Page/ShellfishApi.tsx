export function fetchProductByShell(): Promise<{ data: { success: boolean; products: any[] } }> {
    return new Promise(async (resolve, reject) => {
      try {
        const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/fishproducts/shell`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const datashell = await response.json();
        resolve({ data: datashell }); 
      } catch (error) {
        reject(error);
      }
    });
  }
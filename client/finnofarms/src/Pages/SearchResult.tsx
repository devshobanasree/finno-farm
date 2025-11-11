import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import CategoryHeroSection from 'src/Components/Caregory-Page/Hero';
import SearchProductCardGrid from 'src/Components/Products/SearchProductCardGrid';

export default function SearchResult() {
  const [data, setData] = useState<any[]>([]); 
  const [search, setSearch] = useState<string>('');
  const { id } = useParams<{ id: string }>();


  useEffect(() => {
    if (id) {
      setSearch(id);
    }
  }, [id]);


  useEffect(() => {
    if (search) {
      fetchSearchResults(search);
    }
  }, [search]);


  const fetchSearchResults = async (query: string) => {
    try {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/search?searchQuery=${query}`);
      if (!response.ok) {
        throw new Error('Failed to fetch search results');
      }
      const datasea = await response.json();

      const { combinedResults, uniqueIndividualResults } = datasea;
  
      
      if (Array.isArray(combinedResults) && Array.isArray(uniqueIndividualResults)) {
        setData([...combinedResults, ...uniqueIndividualResults]);
      } else if (Array.isArray(combinedResults)) {
        setData(combinedResults);
      } else if (Array.isArray(uniqueIndividualResults)) {
        setData(uniqueIndividualResults);
      } else {
        setData([]);
      }
  
      // console.log(datasea); 
    } catch (error) {
      console.error('Error fetching search results:', error);
      setData([]);
    }
  };
  

  const capitalizeFirstLetter = (str: string): string => {
    if (str.length === 0) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <>
      <CategoryHeroSection
        backgroundThumbnail="/assets/images/bundle/attachment/vegetable.jpg"
        heroTitle={`Search Results`}
        heroDescription="Get your searched items here."
      />
      {data.length 
      
      ?
      
      <div className="mx-auto max-w-[1920px] px-4 md:px-6 lg:px-8 2xl:px-10">
        <SearchProductCardGrid
          className="mt-7 md:mt-8 xl:mt-10 pb-20"
          products={data}
          error={false}
          isLoading={false}
          // params="Fish"
          accentColor="bg-brand"
          />
      </div>

      :

      <p className='text-brand-dark text-center my-10 3xl:text-[25px] 3xl:leading-9 text-lg lg:text-xl xl:text-[22px] xl:leading-8 font-bold font-manrope'>😞😞 {`No results found for `} <span className='text-red-500'>{search} 😞😞</span></p>
        }
    </>
  );
}

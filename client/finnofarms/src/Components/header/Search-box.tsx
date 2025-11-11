import { useState } from "react";
import SearchIcon from "../icons/search-icon";
import CloseIcon from "../icons/close-icon";
import { useNavigate } from "react-router-dom";

import React from "react";

export default function Search({ setIsNavOpen }: { setIsNavOpen: (isOpen: boolean) => void }): JSX.Element {
  const nav = useNavigate();
  const [searchText, setSearchText] = useState("");
  const [isFocused, setIsFocused] = useState(false); 
  const searchId = "search";

  const onClear = () => {
    setSearchText("");
  };

  const onchange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };

  const onsubmithandle = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchText.trim()) { 
      nav(`searchquery/${searchText.trim()}`);
      setIsFocused(false)
      setSearchText(""); 
    }
    if (setIsNavOpen) {
      setIsNavOpen(false);
    }
  };

  return (
    <>
      {isFocused && (
        <div
          className={`fixed inset-0 bg-black transition-opacity duration-300 ${
            isFocused ? "opacity-50" : "opacity-0"
          } z-20`}
        />
      )}
      
      <div className={`w-full flex lg:max-w-[650px] 2xl:max-w-[800px] lg:mx-8 ${isFocused ? "overflow-hidden" : ""}`}>
        <div className="relative z-30 flex flex-col justify-center w-full shrink-0">
          <div className="flex flex-col w-full mx-auto">
            <form
              className="relative flex w-full rounded-md"
              noValidate
              role="search"
              onSubmit={onsubmithandle}
            >
              <label
                htmlFor={searchId}
                className="relative flex flex-1 items-center py-0.5"
              >
                <input
                  id={searchId}
                  className="text-heading outline-none w-full h-[52px] pl-5 pr-14 bg-fill-one text-brand-dark text-sm lg:text-15px rounded-md transition-all duration-200 focus:border-brand focus:ring-0 placeholder:text-brand-dark/50 border border-border-base"
                  placeholder="What are you looking..."
                  aria-label={searchId}
                  onChange={onchange}
                  onFocus={() => setIsFocused(true)} 
                  onBlur={() => setIsFocused(false)}
                  value={searchText}
                />
                
                {searchText ? (
                  <button
                    type="button"
                    onClick={onClear}
                    title="Clear search"
                    className="absolute right-0 top-0 flex items-center justify-center h-full w-14 md:w-16 transition duration-200 ease-in-out outline-none hover:text-heading focus:outline-none"
                  >
                    <CloseIcon className="w-[17px] h-[17px] text-brand-dark text-opacity-40" />
                  </button>
                ) : (
                  <button type="submit" className="absolute right-0 top-0 flex items-center justify-center h-full w-14 md:w-16 shrink-0 focus:outline-none">
                    <SearchIcon className="w-5 h-5 text-brand-dark text-opacity-40" />
                  </button>
                )}
              </label>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

import { useState } from "react";
import { Tab, TabGroup, TabList, TabPanels, TabPanel } from "@headlessui/react";



function classNames(...classes: any) {
  return classes.filter(Boolean).join(" ");
}

export default function Fruvegprod(props:any) {
  let [tabHeading] = useState({
    Product_Details: "",
  });


  return (
    <div className="w-full xl:px-2 py-11 lg:py-14 xl:py-16 sm:px-0">
      <TabGroup>
        <TabList className="block border-b border-border-base">
          {Object.keys(tabHeading).map((item) => (
            <Tab
              key={item}
              className={({ selected }) =>
                classNames(
                  "relative inline-block transition-all text-15px lg:text-17px leading-5 text-brand-dark focus:outline-none pb-3 lg:pb-5 hover:text-brand mr-8",
                  selected
                    ? "font-semibold after:absolute after:w-full after:h-0.5 after:bottom-0 after:translate-y-[1px] after:left-0 after:bg-brand"
                    : ""
                )
              }
            >
              {item.split("_").join(" ")}
            </Tab>
          ))}
        </TabList>
        <TabPanels className="mt-6 lg:mt-9">
          <TabPanel className="lg:flex">
            <div className="text-sm sm:text-15px text-brand-muted leading-[2em] space-y-4 lg:space-y-5 xl:space-y-7">
              <p>
                {props.proddetone}
              </p>
              <p>
                {props.proddettwo}
              </p>
            </div>
            <div className="shrink-0 lg:w-[400px] xl:w-[480px] 2xl:w-[550px] 3xl:w-[680px] lg:pl-10 xl:pl-14 2xl:pl-20 pt-5 lg:pt-0">
              <h3 className="xl:text-lg mb-4 pt-0.5 text-base lg:text-[17px] lg:leading-7 font-medium text-brand-dark">
                Nutrition Facts
              </h3>
              <div className="border rounded border-border-four">
                <table className="w-full text-brand-dark text-15px">
                  <thead>
                    <tr className="border-b border-border-four">
                      <th className="px-4 pt-3 pb-4 text-sm font-medium lg:px-5 xl:px-6 lg:pb-6 text-left lg:text-15px xl:text-base">
                        Amount per serving
                        <span className="block font-semibold text-lg lg:text-xl xl:text-2xl pt-0.5">
                          Calories
                        </span>
                      </th>
                      <th className="border-s border-border-four px-4 lg:px-5 xl:px-6 pt-3 pb-5 text-right w-24 lg:w-28 xl:w-36 font-semibold text-md lg:text-xl xl:text-[25px]">
                        {(props.cals)}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="font-normal border-b border-border-four last:border-b-0">
                      <td className="px-4 py-3 lg:px-5 xl:px-6">
                        Total Fat 
                      </td>
                      <td className="w-24 px-4 py-3 border-s border-border-four lg:px-5 xl:px-6 text-right lg:w-28 xl:w-36">
                      {(props.fat)}
                      </td>
                    </tr>
                    <tr className="font-normal border-b border-border-four last:border-b-0">
                      <td className="px-4 py-3 lg:px-5 xl:px-6">
                        Carbohydrate
                      </td>
                      <td className="w-24 px-4 py-3 border-s border-border-four lg:px-5 xl:px-6 text-right lg:w-28 xl:w-36">
                      {(props.carbs)}
                      </td>
                    </tr>
                    <tr className="font-normal border-b border-border-four last:border-b-0">
                      <td className="px-4 py-3 lg:px-5 xl:px-6">Protien</td>
                      <td className="w-24 px-4 py-3 border-s border-border-four lg:px-5 xl:px-6 text-right lg:w-28 xl:w-36">
                      {(props.prot)}
                      </td>
                    </tr>
                    <tr className="font-normal border-b border-border-four last:border-b-0">
                      <td className="px-4 py-3 lg:px-5 xl:px-6">Fibre</td>
                      <td className="w-24 px-4 py-3 border-s border-border-four lg:px-5 xl:px-6 text-right lg:w-28 xl:w-36">
                      {(props.fib)}
                      </td>
                    </tr>
                    <tr className="font-normal border-b border-border-four last:border-b-0">
                      <td className="px-4 py-3 lg:px-5 xl:px-6">Sugar</td>
                      <td className="w-24 px-4 py-3 border-s border-border-four lg:px-5 xl:px-6 text-right lg:w-28 xl:w-36">
                      {(props.sug)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </TabPanel>
        </TabPanels>
      </TabGroup>
    </div>
  );
}

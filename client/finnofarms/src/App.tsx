import React, { useEffect } from "react";
import Page from "./Page";
import ReactGA from "react-ga4";

const trackingId = "G-B5HLHQGB93";
ReactGA.initialize(trackingId);

function App() {

  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: window.location.pathname + window.location.search });
  }, []);

  return (
    <div className="App">
       <Page /> 
    </div>
  );
}

export default App;
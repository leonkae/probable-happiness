import {useEffect} from "react";

function Effect() {
  useEffect(() => {
    console.log("Component mounted");
    return () => {
      console.log("Component unmounted");
    };
  }, []);
}


export default Effect;
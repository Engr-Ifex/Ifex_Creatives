import { useState } from "react";
import { LoaderContext } from "../hooks/useLoader";

export const LoaderProvider = ({ children }) => {
  // Starts as true. The Loader turns it off once its exit animation has finished.
  const [loading, setLoading] = useState(true);

  return (
    <LoaderContext.Provider value={{ loading, setLoading }}>
      {children}
    </LoaderContext.Provider>
  );
};

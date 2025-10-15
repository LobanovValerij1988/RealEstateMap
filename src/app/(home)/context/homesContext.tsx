"use client";
import { Home } from "@/types/home";
import homesData from "@/../public/1000_homes.json";
import { createContext, useContext, useState, ReactNode } from "react";

interface HomesContextType {
  homes: Home[];
  setHomes: (homes: Home[]) => void;
}

const HomeContext = createContext<HomesContextType | undefined>(undefined);

export const HomesProvider = ({ children }: { children: ReactNode }) => {
  const [homes, setHomes] = useState<Home[]>(homesData as Home[]);

  return (
    <HomeContext.Provider value={{ homes, setHomes }}>
      {children}
    </HomeContext.Provider>
  );
};

export const useHomesContext = () => {
  const context = useContext(HomeContext);
  if (!context)
    throw new Error("useHomesContext must be used within HomesProvider");
  return context;
};

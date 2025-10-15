import HomeTable from "./components/HomeTable";
import AccommodationMap from "./components/AccommodationMap";
import { HomesProvider } from "./context/homesContext";
import TableFooter from "./components/TableFooter";

export default function Page() {
  return (
    <HomesProvider>
      <div className="max-w-7xl h-[80vh] mx-auto py-10">
        <div className="flex flex-col md:flex-row justify-between items-center  mb-6 mx-4">
          <h1 className="text-3xl font-bold text-gray-900">
            Expert Frontend Interview Task
          </h1>
          <AccommodationMap />
        </div>

        <div className="w-full h-[calc(100%-56px)] flex flex-col">
          <div className="flex-1 border border-gray-200 rounded-t-lg overflow-hidden shadow-sm">
            <HomeTable />
          </div>
          <TableFooter />
        </div>
      </div>
    </HomesProvider>
  );
}

"use client";
import { useHomesContext } from "../context/homesContext";

export default function TableFooter() {
  const { homes } = useHomesContext();
  return (
    <div className="px-4 py-3 bg-gray-50 border border-gray-200 border-t-0 rounded-b-lg text-sm text-gray-600 font-medium">
      Showing {homes.length.toLocaleString()} rows
    </div>
  );
}

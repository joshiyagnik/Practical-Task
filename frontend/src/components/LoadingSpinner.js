import React from "react";

export default function LoadingSpinner() {
  return (
    <div className="flex justify-center py-8">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-700"></div>
    </div>
  );
}

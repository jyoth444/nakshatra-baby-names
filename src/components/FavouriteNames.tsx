"use client";

/**
 * FavouriteNames - Displays the user's saved favourite names.
 * Data is persisted using localStorage via the useFavourites hook.
 */

import { Heart, Trash2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import NameCard from "@/components/NameCard";
import type { BabyName } from "@/utils/nameFilter";

interface FavouriteNamesProps {
  favourites: BabyName[];
  onToggleFavourite: (name: BabyName) => void;
  onClearAll: () => void;
}

export default function FavouriteNames({
  favourites,
  onToggleFavourite,
  onClearAll,
}: FavouriteNamesProps) {
  // Export favourites as text
  const handleExport = () => {
    const text = favourites
      .map((f) => `${f.name} - ${f.meaning} (${f.origin}, ${f.gender})`)
      .join("\n");

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "favourite-baby-names.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (favourites.length === 0) {
    return (
      <Card className="shadow-sm border-gray-100 dark:border-gray-800">
        <CardContent className="py-12 text-center">
          <Heart className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            No favourite names saved yet
          </p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
            Click the heart icon on any name card to save it here.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header with actions */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500" fill="currentColor" />
            My Favourite Names
            <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
              ({favourites.length})
            </span>
          </h3>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            className="text-gray-600 dark:text-gray-300"
          >
            <Download className="h-4 w-4 mr-1" />
            Export
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onClearAll}
            className="text-red-500 hover:text-red-600 hover:border-red-300"
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        </div>
      </div>

      {/* Favourite name cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {favourites.map((name) => (
          <NameCard
            key={name.name}
            name={name}
            isFavourite={true}
            onToggleFavourite={onToggleFavourite}
          />
        ))}
      </div>
    </div>
  );
}

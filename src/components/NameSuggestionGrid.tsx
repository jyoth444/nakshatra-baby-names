"use client";

/**
 * NameSuggestionGrid - Displays filtered baby name suggestions in a card grid.
 * Allows filtering by syllables, gender, and origin.
 */

import { useState, useEffect } from "react";
import { Filter, Baby } from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { filterNamesAction } from "@/lib/actions";
import NameCard from "@/components/NameCard";
import type { BabyName } from "@/utils/nameFilter";

interface NameSuggestionGridProps {
  syllables: string[];
  isFavourite: (name: string) => boolean;
  onToggleFavourite: (name: BabyName) => void;
}

export default function NameSuggestionGrid({
  syllables,
  isFavourite,
  onToggleFavourite,
}: NameSuggestionGridProps) {
  const [names, setNames] = useState<BabyName[]>([]);
  const [gender, setGender] = useState("all");
  const [origin, setOrigin] = useState("all");
  const [selectedSyllables, setSelectedSyllables] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Initialize selected syllables from nakshatra result
  useEffect(() => {
    if (syllables.length > 0) {
      setSelectedSyllables(syllables);
    }
  }, [syllables]);

  // Filter names whenever filters change
  useEffect(() => {
    const fetchNames = async () => {
      setIsLoading(true);
      try {
        const filtered = await filterNamesAction(
          selectedSyllables,
          gender,
          origin
        );
        setNames(filtered);
      } catch (error) {
        console.error("Error filtering names:", error);
      }
      setIsLoading(false);
    };

    fetchNames();
  }, [selectedSyllables, gender, origin]);

  // Toggle a syllable selection
  const toggleSyllable = (syllable: string) => {
    setSelectedSyllables((prev) =>
      prev.includes(syllable)
        ? prev.filter((s) => s !== syllable)
        : [...prev, syllable]
    );
  };

  return (
    <div className="space-y-6">
      {/* Filter Controls */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="h-5 w-5 text-orange-500" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Filter Names
          </h3>
        </div>

        <div className="space-y-4">
          {/* Syllable selection */}
          {syllables.length > 0 && (
            <div>
              <Label className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2 block">
                Starting Syllables
              </Label>
              <div className="flex flex-wrap gap-2">
                {syllables.map((syllable) => (
                  <Badge
                    key={syllable}
                    variant={
                      selectedSyllables.includes(syllable)
                        ? "default"
                        : "outline"
                    }
                    className={`cursor-pointer text-sm px-3 py-1.5 transition-all ${
                      selectedSyllables.includes(syllable)
                        ? "bg-orange-500 hover:bg-orange-600 text-white border-orange-500"
                        : "hover:border-orange-300 hover:text-orange-600"
                    }`}
                    onClick={() => toggleSyllable(syllable)}
                  >
                    {syllable}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Gender and Origin filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2 block">
                Gender
              </Label>
              <Select value={gender} onValueChange={setGender}>
                <SelectTrigger className="border-gray-200 dark:border-gray-700">
                  <SelectValue placeholder="All Genders" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Genders</SelectItem>
                  <SelectItem value="male">Boy</SelectItem>
                  <SelectItem value="female">Girl</SelectItem>
                  <SelectItem value="unisex">Unisex</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2 block">
                Origin
              </Label>
              <Select value={origin} onValueChange={setOrigin}>
                <SelectTrigger className="border-gray-200 dark:border-gray-700">
                  <SelectValue placeholder="All Origins" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Origins</SelectItem>
                  <SelectItem value="Sanskrit">Sanskrit</SelectItem>
                  <SelectItem value="Hindi">Hindi</SelectItem>
                  <SelectItem value="Tamil">Tamil</SelectItem>
                  <SelectItem value="Arabic">Arabic</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {isLoading ? (
            "Loading..."
          ) : (
            <>
              Found{" "}
              <span className="font-semibold text-gray-700 dark:text-gray-200">
                {names.length}
              </span>{" "}
              names
            </>
          )}
        </p>
      </div>

      {/* Name cards grid */}
      {names.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {names.map((name) => (
            <NameCard
              key={name.name}
              name={name}
              isFavourite={isFavourite(name.name)}
              onToggleFavourite={onToggleFavourite}
            />
          ))}
        </div>
      ) : (
        !isLoading && (
          <div className="text-center py-12">
            <Baby className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
            <p className="text-gray-500 dark:text-gray-400">
              No names found matching your filters.
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
              Try adjusting the syllables or filters above.
            </p>
          </div>
        )
      )}
    </div>
  );
}

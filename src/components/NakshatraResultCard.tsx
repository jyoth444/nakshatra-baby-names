"use client";

/**
 * NakshatraResultCard - Displays the calculated Nakshatra, Rashi, Pada,
 * and recommended starting syllables in a beautiful card layout.
 */

import { Star, Moon, Compass, Type } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { NakshatraResult } from "@/utils/nakshatraCalculator";

interface NakshatraResultCardProps {
  result: NakshatraResult;
}

export default function NakshatraResultCard({
  result,
}: NakshatraResultCardProps) {
  return (
    <Card className="w-full max-w-lg mx-auto shadow-xl border-orange-100 dark:border-orange-900/30 overflow-hidden">
      {/* Header gradient band */}
      <div className="h-2 bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400" />

      <CardHeader className="text-center pb-4">
        <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
          ✨ Nakshatra Result
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Nakshatra */}
        <div className="flex items-center gap-3 rounded-xl bg-orange-50 dark:bg-orange-950/30 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-900/50">
            <Star className="h-5 w-5 text-orange-600 dark:text-orange-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Nakshatra
            </p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {result.nakshatra}
            </p>
          </div>
        </div>

        {/* Rashi */}
        <div className="flex items-center gap-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/50">
            <Moon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Rashi (Moon Sign)
            </p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {result.rashi}
            </p>
          </div>
        </div>

        {/* Pada */}
        <div className="flex items-center gap-3 rounded-xl bg-yellow-50 dark:bg-yellow-950/30 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100 dark:bg-yellow-900/50">
            <Compass className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Pada
            </p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {result.pada}
            </p>
          </div>
        </div>

        {/* Starting Syllables */}
        <div className="rounded-xl bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 p-4">
          <div className="flex items-center gap-2 mb-3">
            <Type className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Recommended Starting Syllables
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {result.allSyllables.map((syllable, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-white dark:bg-gray-800 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 text-base px-4 py-1.5 font-semibold shadow-sm"
              >
                {syllable}
              </Badge>
            ))}
          </div>
        </div>

        {/* Deity info */}
        <div className="text-center pt-2">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            Deity: <span className="font-medium text-gray-600 dark:text-gray-300">{result.deity}</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

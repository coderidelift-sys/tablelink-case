<?php

namespace App\Helpers;

use Faker\Generator as Faker;

class PriceHelper
{
    public static function generatePrice(Faker $faker, int $min = 50, int $max = 10000): int
    {
        $price = $faker->numberBetween($min, $max);

        if ($price >= 50 && $price < 200) {
            return $price;
        } elseif ($price >= 200 && $price < 500) {
            return round($price / 2) * 2;
        } elseif ($price >= 500 && $price < 2000) {
            return round($price / 5) * 5;
        } elseif ($price >= 2000 && $price < 5000) {
            return round($price / 10) * 10;
        } else {
            return round($price / 25) * 25;
        }
    }

    public static function applyStepRounding($price): int
    {
        $price = (int) $price;

        if ($price >= 50 && $price < 200) {
            return $price;
        } elseif ($price >= 200 && $price < 500) {
            return round($price / 2) * 2;
        } elseif ($price >= 500 && $price < 2000) {
            return round($price / 5) * 5;
        } elseif ($price >= 2000 && $price < 5000) {
            return round($price / 10) * 10;
        } else {
            return round($price / 25) * 25;
        }
    }
}

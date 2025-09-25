<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Department>
 */
class DepartmentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $departments = [
            'Human Resources',
            'Finance',
            'Marketing',
            'Sales',
            'Engineering',
            'Customer Support',
            'Research & Development',
            'Operations',
        ];
        return [
            'name' => $departments[array_rand($departments)],
        ];
    }
}

<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use App\Models\Post;
use Illuminate\Database\Seeder;

class PostSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Post::create([
            'title' => 'First Post',
            'content' => 'This is my first blog post!',
        ]);

        Post::create([
            'title' => 'Second Post',
            'content' => 'Hello from Laravel + React integration!',
        ]);
    }
}

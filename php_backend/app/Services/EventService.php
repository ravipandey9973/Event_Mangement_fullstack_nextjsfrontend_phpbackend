<?php

namespace App\Services;

use App\Models\Event;
use Illuminate\Pagination\LengthAwarePaginator;

class EventService
{
    public function getUpcomingEvents(): LengthAwarePaginator
    {
        return Event::where('start_time', '>', now())
            ->orderBy('start_time')
            ->paginate(10);
    }

    public function createEvent(array $data): Event
    {
        return Event::create($data);
    }
}
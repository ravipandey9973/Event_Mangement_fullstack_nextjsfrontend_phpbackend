<?php

namespace App\Services;

use App\Models\Attendee;
use App\Models\Event;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;

class AttendeeService
{
    public function getAttendeesForEvent(Event $event): LengthAwarePaginator
    {
        return $event->attendees()
            ->orderBy('created_at')
            ->paginate(10);
    }

    public function registerAttendee(Event $event, array $data): array
    {
        return DB::transaction(function () use ($event, $data) {
            // Check capacity
            if (!$event->hasAvailableCapacity()) {
                throw new \Exception('Event has reached maximum capacity.');
            }

            // Check duplicate registration
            if ($event->attendees()->where('email', $data['email'])->exists()) {
                throw new \Exception('This email is already registered for the event.');
            }

            $attendee = $event->attendees()->create($data);

            return [
                'attendee' => $attendee,
                'remaining_capacity' => $event->max_capacity - $event->fresh()->registered_attendees_count
            ];
        });
    }
}
<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreAttendeeRequest;
use App\Models\Event;
use App\Services\AttendeeService;
use Illuminate\Http\JsonResponse;

class AttendeeController extends Controller
{
    public function __construct(private AttendeeService $attendeeService) {}

    public function index(Event $event): JsonResponse
    {
        $attendees = $this->attendeeService->getAttendeesForEvent($event);

        return response()->json([
            'data' => $attendees->items(),
            'meta' => [
                'current_page' => $attendees->currentPage(),
                'total' => $attendees->total(),
                'per_page' => $attendees->perPage(),
                'last_page' => $attendees->lastPage(),
                'event_capacity' => $event->max_capacity,
                'registered_count' => $event->registered_attendees_count,
                'available_capacity' => $event->max_capacity - $event->registered_attendees_count
            ]
        ]);
    }

    public function store(StoreAttendeeRequest $request, Event $event): JsonResponse
    {
        try {
            $result = $this->attendeeService->registerAttendee($event, $request->validated());

            return response()->json([
                'message' => 'Attendee registered successfully.',
                'data' => $result['attendee'],
                'remaining_capacity' => $result['remaining_capacity']
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 422);
        }
    }
}
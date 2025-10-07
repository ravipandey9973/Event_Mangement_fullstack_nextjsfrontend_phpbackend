<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Event extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'location', 
        'start_time',
        'end_time',
        'max_capacity'
    ];

    protected $casts = [
        'start_time' => 'datetime',
        'end_time' => 'datetime',
    ];

    public function attendees(): HasMany
    {
        return $this->hasMany(Attendee::class);
    }

    public function getRegisteredAttendeesCountAttribute(): int
    {
        return $this->attendees()->count();
    }

    public function hasAvailableCapacity(): bool
    {
        return $this->registered_attendees_count < $this->max_capacity;
    }
}
<?php

namespace App\Services;

use App\Enums\UserRole;
use App\Models\Document;
use App\Models\User;
use Carbon\Carbon;

class ABACService
{
    public function can(string $action, User $user, Document $document): bool
    {
        switch ($action) {
            case 'view':
                return $user->role === UserRole::ADMIN->value
                    || $user->id === $document->owner_id
                    || ($user->department_id === $document->department_id
                        && $user->clearance_level >= $document->classification_level);

            case 'edit':
                return $user->id === $document->owner_id
                    || ($user->clearance_level >= $document->classification_level && $user->department_id === $document->department_id);

            case 'delete':
                $now = Carbon::now()->format('H:i');
                return $user->clearance_level >= $document->classification_level
                    && $user->department_id === $document->department_id
                    && $now >= '09:00' && $now <= '18:00';

            default:
                return false;
        }
    }
}

<?php

namespace App\Services;

use App\Models\Document;
use Illuminate\Support\Facades\Auth;

class DocumentService
{
    private Document $document;

    public function __construct()
    {
        $this->document = new Document();
    }

    public function store(string $title, string $content, int $departmentId, int $classificationLevel): Document
    {
        return $this->document->create([
            'title' => $title,
            'content' => $content,
            'department_id' => $departmentId,
            'owner_id' => Auth::id(),
            'classification_level' => $classificationLevel
        ]);
    }
}

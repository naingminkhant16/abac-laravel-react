<?php

namespace App\Http\Controllers;

use App\Enums\UserRole;
use App\Models\Department;
use App\Models\Document;
use App\Services\ABACService;
use App\Services\AuthService;
use App\Services\DocumentService;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;
use Random\RandomException;
use Str;

class DashboardController extends Controller
{
    public function __construct(
        private readonly DocumentService $documentService,
        private readonly ABACService     $abacService,
        private readonly AuthService     $authService
    )
    {
    }

    public function documents(): Response
    {
        $documents = Document::with(['owner', 'department'])
            ->select('id', 'title', 'content', 'owner_id', 'department_id', 'classification_level', 'created_at')
            ->get()
            ->map(fn($doc) => [
                'id' => $doc->id,
                'title' => $doc->title,
                'content' => Str::limit($doc->content, 10),
                'owner' => $doc->owner->name ?? 'N/A',
                'department' => $doc->department->name ?? 'N/A',
                'classification_level' => $doc->classification_level,
                'created_at' => $doc->created_at->toDateTimeString(),
            ]);
        return Inertia::render('dashboard/Documents', compact('documents'));
    }

    public function createDocument(): Response
    {
        $departments = Department::select('id', 'name')->get();
        return Inertia::render('dashboard/CreateDocument', compact('departments'));
    }

    public function storeDocument(Request $request): RedirectResponse
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'department' => "required|exists:departments,id",
            'classification_level' => 'required|min:1|max:5'
        ]);

        $this->documentService->store(
            $request->title,
            $request->get('content'),
            $request->department,
            $request->classification_level
        );

        return redirect()->route('dashboard.documents');
    }

    public function showDocument(Document $document): Response
    {
        abort_if(!$this->abacService->can('view', Auth::user(), $document), 403, "You don't have access to this document");
        $document = [
            'id' => $document->id,
            'title' => $document->title,
            'content' => $document->content, 10,
            'owner' => $document->owner->name ?? 'N/A',
            'department' => $document->department->name ?? 'N/A',
            'classification_level' => $document->classification_level,
            'created_at' => Carbon::parse($document->created_at)->diffForHumans(),
        ];
        return Inertia::render('dashboard/ShowDocument', compact('document'));
    }

    public function registerUser(): Response
    {
        abort_if(!(Auth::user()->role === UserRole::ADMIN->value), 403, "You don't have access to do this function");
        $departments = Department::select('id', 'name')->get();
        return Inertia::render('dashboard/RegisterUser', compact('departments'));
    }

    /**
     * @throws RandomException
     */
    public function storeUser(Request $request): RedirectResponse
    {
        abort_if(!(Auth::user()->role === UserRole::ADMIN->value), 403, "You don't have access to do this function");

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'department_id' => 'required|exists:departments,id',
            'clearance_level' => 'required|integer|min:1|max:5',
        ]);
        $this->authService->registerUser(
            $request->get('name'),
            $request->get('email'),
            $request->get('department_id'),
            $request->get('clearance_level')
        );
        return redirect()->route('dashboard.documents');
    }

    public function editDocument(Document $document): Response
    {
        abort_if(
            !$this->abacService->can('edit', Auth::user(), $document),
            403, "You don't have access to this document"
        );

        $departments = Department::select('id', 'name')->get();
        return Inertia::render('dashboard/EditDocument', [
            'document' => [
                'id' => $document->id,
                'title' => $document->title,
                'content' => $document->content,
                'department' => $document->department_id,
                'classification_level' => $document->classification_level,
            ],
            'departments' => $departments,
        ]);
    }

    public function updateDocument(Request $request, Document $document): RedirectResponse
    {
        abort_if(
            !$this->abacService->can('edit', Auth::user(), $document),
            403, "You don't have access to this document"
        );
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'department' => 'required|exists:departments,id',
            'classification_level' => 'required|integer|min:1|max:5',
        ]);
        $document->update([
            'title' => $validated['title'],
            'content' => $validated['content'],
            'department_id' => $validated['department'],
            'classification_level' => $validated['classification_level'],
        ]);
        return redirect()->route('dashboard.documents');
    }

    public function destroyDocument(Document $document): RedirectResponse
    {
        abort_if(
            !$this->abacService->can('delete', Auth::user(), $document),
            403, "You don't have access to delete this document"
        );
        $document->delete();
        return redirect()->route('dashboard.documents');
    }
}

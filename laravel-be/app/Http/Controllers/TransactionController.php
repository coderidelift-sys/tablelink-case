<?php

namespace App\Http\Controllers;

use App\Http\Requests\TransactionListRequest;
use App\Http\Resources\TransactionResource;
use App\Services\DashboardService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class TransactionController extends Controller
{
    public function __construct(
        private DashboardService $dashboardService
    ) {}

    public function index(TransactionListRequest $request): AnonymousResourceCollection|JsonResponse
    {
        [$dateFrom, $dateTo] = $this->dashboardService->resolveDateRange(
            $request->input('date_from'),
            $request->input('date_to')
        );

        $query = $this->dashboardService->baseQuery(
            $dateFrom,
            $dateTo,
            $request->input('item_id'),
            $request->input('user_type')
        )
            ->with(['buyer:id,name,type', 'seller:id,name,type', 'item:id,item_code,item_name']);

        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->whereHas('buyer', fn ($b) => $b->where('name', 'like', "%{$search}%"))
                    ->orWhereHas('seller', fn ($b) => $b->where('name', 'like', "%{$search}%"))
                    ->orWhereHas('item', fn ($b) => $b->where('item_name', 'like', "%{$search}%")->orWhere('item_code', 'like', "%{$search}%"));
            });
        }

        $sortBy = $request->input('sort_by', 'created_at');
        $sortOrder = $request->input('sort_order', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        $perPage = (int) $request->input('per_page', 15);
        $transactions = $query->paginate($perPage);

        return TransactionResource::collection($transactions);
    }
}

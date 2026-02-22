<?php

namespace App\Http\Controllers;

use App\Http\Requests\DashboardFilterRequest;
use App\Services\DashboardService;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function __construct(
        private DashboardService $dashboardService
    ) {}

    public function summary(DashboardFilterRequest $request): JsonResponse
    {
        $data = $this->dashboardService->getSummary(
            $request->getDateFrom(),
            $request->getDateTo(),
            $request->getItemId(),
            $request->getUserType()
        );
        return response()->json(['data' => $data]);
    }

    public function trend(DashboardFilterRequest $request): JsonResponse
    {
        $data = $this->dashboardService->getTrend(
            $request->getPeriod(),
            $request->getDateFrom(),
            $request->getDateTo(),
            $request->getItemId(),
            $request->getUserType()
        );
        return response()->json(['data' => $data->values()]);
    }

    public function byItem(DashboardFilterRequest $request): JsonResponse
    {
        $data = $this->dashboardService->getByItem(
            $request->getDateFrom(),
            $request->getDateTo(),
            $request->getItemId(),
            $request->getUserType(),
            15
        );
        return response()->json(['data' => $data->values()]);
    }

    public function byUserType(DashboardFilterRequest $request): JsonResponse
    {
        $data = $this->dashboardService->getByUserType(
            $request->getDateFrom(),
            $request->getDateTo(),
            $request->getItemId(),
            $request->getUserType()
        );
        return response()->json(['data' => $data->values()]);
    }
}

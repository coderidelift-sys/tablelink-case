<?php

namespace App\Services;

use App\Models\Transaction;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;

class DashboardService
{
    public function baseQuery(?string $dateFrom = null, ?string $dateTo = null, ?string $itemId = null, ?string $userType = null): Builder
    {
        $query = Transaction::query();

        if ($dateFrom) {
            $query->where('transactions.created_at', '>=', Carbon::parse($dateFrom)->startOfDay());
        }
        if ($dateTo) {
            $query->where('transactions.created_at', '<=', Carbon::parse($dateTo)->endOfDay());
        }
        if ($itemId) {
            $query->where('transactions.item_id', $itemId);
        }
        if ($userType) {
            $query->where(function (Builder $q) use ($userType) {
                $q->whereHas('buyer', fn (Builder $b) => $b->where('type', $userType))
                    ->orWhereHas('seller', fn (Builder $b) => $b->where('type', $userType));
            });
        }

        return $query;
    }

    public function defaultDateRange(): array
    {
        $dateTo = Carbon::now();
        $dateFrom = Carbon::now()->subMonths(3);
        return [$dateFrom->toDateString(), $dateTo->toDateString()];
    }

    public function resolveDateRange(?string $dateFrom, ?string $dateTo): array
    {
        if ($dateFrom && $dateTo) {
            return [$dateFrom, $dateTo];
        }
        return $this->defaultDateRange();
    }

    public function getSummary(?string $dateFrom, ?string $dateTo, ?string $itemId, ?string $userType): array
    {
        [$from, $to] = $this->resolveDateRange($dateFrom, $dateTo);
        $query = $this->baseQuery($from, $to, $itemId, $userType);

        $agg = $query->selectRaw('COUNT(*) as total_transactions, COALESCE(SUM(quantity), 0) as total_quantity, COALESCE(SUM(price * quantity), 0) as total_value')
            ->first();

        return [
            'total_transactions' => (int) $agg->total_transactions,
            'total_quantity' => (int) $agg->total_quantity,
            'total_value' => (int) $agg->total_value,
        ];
    }

    public function getTrend(string $period, ?string $dateFrom, ?string $dateTo, ?string $itemId, ?string $userType): Collection
    {
        [$from, $to] = $this->resolveDateRange($dateFrom, $dateTo);
        $query = $this->baseQuery($from, $to, $itemId, $userType);

        $dateColumn = 'transactions.created_at';
        $groupBy = match ($period) {
            'weekly' => "DATE_FORMAT({$dateColumn}, '%Y-%u')",
            'monthly' => "DATE_FORMAT({$dateColumn}, '%Y-%m')",
            default => "DATE({$dateColumn})",
        };

        $labelFormat = match ($period) {
            'weekly' => "DATE_FORMAT({$dateColumn}, '%Y-W%u')",
            'monthly' => "DATE_FORMAT({$dateColumn}, '%Y-%m')",
            default => "DATE_FORMAT({$dateColumn}, '%Y-%m-%d')",
        };

        $results = $query->clone()
            ->selectRaw("{$groupBy} as period_key, {$labelFormat} as label, COUNT(*) as count, COALESCE(SUM(quantity), 0) as total_quantity, COALESCE(SUM(price * quantity), 0) as total_value")
            ->groupBy('period_key', 'label')
            ->orderBy('period_key')
            ->get();

        return $results->map(fn ($row) => [
            'period' => (string) $row->period_key,
            'label' => (string) $row->label,
            'count' => (int) $row->count,
            'total_quantity' => (int) $row->total_quantity,
            'total_value' => (int) $row->total_value,
        ]);
    }

    public function getByItem(?string $dateFrom, ?string $dateTo, ?string $itemId, ?string $userType, int $limit = 15): Collection
    {
        [$from, $to] = $this->resolveDateRange($dateFrom, $dateTo);
        $query = $this->baseQuery($from, $to, $itemId, $userType);

        $results = $query->clone()
            ->join('items', 'transactions.item_id', '=', 'items.id')
            ->selectRaw('items.id as item_id, items.item_code, items.item_name, COUNT(transactions.id) as count, COALESCE(SUM(transactions.quantity), 0) as total_quantity, COALESCE(SUM(transactions.price * transactions.quantity), 0) as total_value')
            ->groupBy('items.id', 'items.item_code', 'items.item_name')
            ->orderByDesc('total_value')
            ->limit($limit)
            ->get();

        return $results->map(fn ($row) => [
            'item_id' => (string) $row->item_id,
            'item_code' => (string) $row->item_code,
            'item_name' => (string) $row->item_name,
            'count' => (int) $row->count,
            'total_quantity' => (int) $row->total_quantity,
            'total_value' => (int) $row->total_value,
        ]);
    }

    public function getByUserType(?string $dateFrom, ?string $dateTo, ?string $itemId, ?string $userType): Collection
    {
        [$from, $to] = $this->resolveDateRange($dateFrom, $dateTo);
        $query = $this->baseQuery($from, $to, $itemId, null);

        $results = $query->clone()
            ->join('users as buyers', 'transactions.buyer_id', '=', 'buyers.id')
            ->selectRaw('buyers.type as user_type, COUNT(transactions.id) as count, COALESCE(SUM(transactions.quantity), 0) as total_quantity, COALESCE(SUM(transactions.price * transactions.quantity), 0) as total_value')
            ->groupBy('buyers.type')
            ->orderBy('buyers.type')
            ->get();

        return $results->map(fn ($row) => [
            'user_type' => (string) $row->user_type,
            'count' => (int) $row->count,
            'total_quantity' => (int) $row->total_quantity,
            'total_value' => (int) $row->total_value,
        ]);
    }
}

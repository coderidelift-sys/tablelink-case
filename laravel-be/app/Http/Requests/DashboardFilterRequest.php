<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class DashboardFilterRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'period' => ['nullable', 'string', Rule::in(['daily', 'weekly', 'monthly'])],
            'date_from' => ['nullable', 'date', 'required_with:date_to', 'before_or_equal:date_to'],
            'date_to' => ['nullable', 'date', 'required_with:date_from', 'after_or_equal:date_from'],
            'item_id' => ['nullable', 'uuid', 'exists:items,id'],
            'user_type' => ['nullable', 'string', Rule::in(['foreign', 'domestic'])],
        ];
    }

    public function getPeriod(): string
    {
        return $this->input('period', 'daily');
    }

    public function getDateFrom(): ?string
    {
        return $this->input('date_from');
    }

    public function getDateTo(): ?string
    {
        return $this->input('date_to');
    }

    public function getItemId(): ?string
    {
        return $this->input('item_id');
    }

    public function getUserType(): ?string
    {
        return $this->input('user_type');
    }
}

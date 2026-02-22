<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class TransactionListRequest extends FormRequest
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
            'page' => ['nullable', 'integer', 'min:1'],
            'per_page' => ['nullable', 'integer', 'min:10', 'max:100'],
            'sort_by' => ['nullable', 'string', Rule::in(['created_at', 'quantity', 'price', 'buyer_id', 'seller_id', 'item_id'])],
            'sort_order' => ['nullable', 'string', Rule::in(['asc', 'desc'])],
            'search' => ['nullable', 'string', 'max:100'],
        ];
    }
}

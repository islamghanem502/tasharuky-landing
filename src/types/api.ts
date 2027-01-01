// Backend contract, used by src/services

// POST /gifts
export type GiftRequest = {
  items: { id: string; count: number }[] // gifts and extras, by their ids in src/data
  other?: number // an amount the giver typed, added to the items
  amount: number // the total. Check it against the prices before charging.
  currency: 'USD'
  email: string // for the receipt
  locale: 'ar' | 'en' // language of the receipt
}

export type GiftResult =
  | { status: 'redirect'; url: string } // the payment page. It returns to /thanks?amount=AMOUNT, or /en/thanks
  | { status: 'paid' } // done
  | { status: 'failed' }

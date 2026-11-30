// The one place that starts a donation.
// TODO: send the donor to the payment page here.
export function donate({ campaign, amount }) {
  console.info('donate', { campaign: campaign.id, amount })
}

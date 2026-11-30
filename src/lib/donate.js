// The one place that starts a donation.
// TODO: send the donor to the payment page of this campaign here.
export function donate({ campaign }) {
  console.info('donate', { campaign: campaign.id })
}

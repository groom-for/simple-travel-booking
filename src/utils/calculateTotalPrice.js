export function calculateTotalPrice(selectedFlight, selectedOptions) {
  const base = selectedFlight?.basePrice ?? 0;
  const optionsTotal = (selectedOptions ?? []).reduce((acc, option) => acc + (option?.price ?? 0), 0);
  return base + optionsTotal;
}

/**
 * De functie getDaysAgo berekent het tijdsverschil in dagen tussen een opgegeven datum (als ISO-string)
 * en de huidige datum.
 * @param dateStr - Een datum in ISO-formaat, bijvoorbeeld: "2024-01-15T10:00:00Z"
 * @returns Een string die aangeeft hoeveel dagen geleden de datum was, bijvoorbeeld: "2 days ago"
 */
export const getDaysAgo = (dateStr: string): string => {
  const date = new Date(dateStr); // Zet de opgegeven datumstring om in een Date-object
  const now = new Date(); // Haal de huidige datum op
  const millisecondsDifference = now.getTime() - date.getTime(); // Bereken het verschil in milliseconden

  // Bereken het verschil in dagen:
  // 1 dag = 1000 milliseconden * 60 seconden * 60 minuten * 24 uur
  const days = Math.floor(millisecondsDifference / (1000 * 60 * 60 * 24));

  // Voeg een 's' toe aan "day" als er meerdere dagen zijn, anders blijft het enkelvoud.
  return `${days} day${days !== 1 ? "s" : ""} ago`;
};

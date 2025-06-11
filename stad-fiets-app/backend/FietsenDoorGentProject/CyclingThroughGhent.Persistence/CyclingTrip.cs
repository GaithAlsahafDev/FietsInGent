using System;
using System.Collections.Generic;

namespace CyclingThroughGhent.Persistence;

public partial class CyclingTrip
{
    public int CyclingTripId { get; set; }

    public int UserId { get; set; }

    public int RouteId { get; set; }

    public DateTime Date { get; set; }

    public int NumberOfPeople { get; set; }

    public TimeOnly Time { get; set; }

    public string? Feedback { get; set; }

    public virtual Route Route { get; set; } = null!;

    public virtual User User { get; set; } = null!;

    public virtual ICollection<VisitedLocation> VisitedLocations { get; set; } = new List<VisitedLocation>();
}
